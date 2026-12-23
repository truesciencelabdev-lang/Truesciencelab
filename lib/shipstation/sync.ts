import type { Payload } from "payload";
import { sql } from "@payloadcms/db-postgres/drizzle";
import { ADMIN_EMAIL } from "@/lib/email/layout";
import { sendOrderNotice } from "@/lib/email/orderNotice";
import { sendTrackedEmail } from "@/lib/email/sendTrackedEmail";
import { generateShipStationAlertEmail } from "@/lib/email/templates/shipstationAlert";
import { siteUrl } from "@/lib/siteUrl";
import { listShipments, ShipStationError, shipStationRequest, type RemoteOrder, type RemoteShipment } from "./client";
import { getShipStationConfig, MAX_SYNC_ATTEMPTS, type ShipStationConfig } from "./config";
import { buildShipStationOrder, orderIdFromKey, orderKeyFor, parseResourceUrl, toPacificTime } from "./mapOrder";
import { carrierName, trackingUrl } from "./tracking";

/**
 * Keeps ShipStation and the orders table in step. Nothing here may be awaited inside an Orders hook,
 * because every function updates the order row (see runAfterSave).
 *
 * All writes are single SQL statements on the shipping columns only. A Payload update would write the
 * whole order back and could undo a change made in the meantime. For the same reason the Orders
 * `beforeChange` hook drops these columns from every normal save.
 */

type Id = number | string;
type Outcome = "done" | "nothing" | "manual" | "failed" | "rate_limited";

const rowsOf = async (payload: Payload, query: ReturnType<typeof sql>): Promise<any[]> =>
  (await (payload.db as any).drizzle.execute(query)).rows ?? [];

const loadOrder = (payload: Payload, id: Id): Promise<any> =>
  payload.findByID({ collection: "orders", id, depth: 1, overrideAccess: true });

export async function alertStaff(order: { id: Id; orderNumber?: string | null }, problem: string, whatToDo: string) {
  const email = generateShipStationAlertEmail({
    orderId: order.id,
    orderNumber: String(order.orderNumber || order.id),
    problem,
    whatToDo,
  });
  await sendTrackedEmail({ to: ADMIN_EMAIL, subject: email.subject, html: email.html });
}

const isReversed = (row: any): boolean => row?.status === "cancelled" || row?.status === "refunded";

/** Hands an order over to staff. `sending` is true when a push ends this way, not a cancellation. */
async function markManual(payload: Payload, order: any, problem: string, whatToDo: string, sending = false): Promise<Outcome> {
  const [row] = await rowsOf(payload, sql`
    UPDATE orders SET shipstation_sync_status = 'manual', shipstation_sync_error = ${problem}, shipstation_claimed_at = NULL
    WHERE id = ${order.id}
    RETURNING status`);
  // Cancelled or refunded while it was being sent: telling staff to ship it would be wrong.
  if (sending && isReversed(row)) return cancelOrder(payload, order.id, { justReversed: true });
  await alertStaff(order, problem, whatToDo);
  return "manual";
}

/** Records a failed try. The cron job tries again; after the last try staff are told once. */
async function recordFailure(payload: Payload, order: any, err: unknown, whatToDo: string, sending = false): Promise<Outcome> {
  const rateLimited = err instanceof ShipStationError && err.rateLimited;
  const message = (err instanceof Error ? err.message : String(err)).slice(0, 500);
  console.error(`ShipStation: order ${order.id} failed:`, message);
  const [row] = await rowsOf(payload, sql`
    UPDATE orders SET shipstation_sync_status = 'failed', shipstation_sync_error = ${message}, shipstation_claimed_at = NULL,
      shipstation_sync_attempts = GREATEST(COALESCE(shipstation_sync_attempts, 0) - ${rateLimited ? 1 : 0}, 0)
    WHERE id = ${order.id}
    RETURNING status, shipstation_sync_attempts AS attempts`);
  if (sending && isReversed(row)) return cancelOrder(payload, order.id, { justReversed: true });
  if (rateLimited) return "rate_limited";
  if (Number(row?.attempts) >= MAX_SYNC_ATTEMPTS) {
    await alertStaff(order, `ShipStation could not be updated after ${MAX_SYNC_ATTEMPTS} tries. Last error: ${message}`, whatToDo);
  }
  return "failed";
}

async function fetchRemoteOrder(config: ShipStationConfig, remoteId: Id): Promise<RemoteOrder | null> {
  try {
    return await shipStationRequest<RemoteOrder>(config, "GET", `/orders/${encodeURIComponent(remoteId)}`);
  } catch (err) {
    if (err instanceof ShipStationError && err.status === 404) return null;
    throw err;
  }
}

/** The account is shared, so nothing is changed unless its key proves it is this very order. */
function assertOurs(remote: RemoteOrder, id: Id) {
  if (orderIdFromKey(remote.orderKey) !== Number(id)) {
    throw new Error("The ShipStation order linked to this order belongs to something else, so it was left alone.");
  }
}

/** Sends a paid order to ShipStation. Safe to call at any time: only a paid, waiting order is sent. */
export async function pushOrder(payload: Payload, id: Id): Promise<Outcome> {
  const config = getShipStationConfig();
  if (!config) return "nothing";

  const claimed = await rowsOf(payload, sql`
    UPDATE orders SET shipstation_claimed_at = now(), shipstation_sync_attempts = COALESCE(shipstation_sync_attempts, 0) + 1
    WHERE id = ${id} AND payment_status = 'captured' AND status IN ('pending', 'paid')
      AND shipstation_sync_status IN ('pending', 'failed')
      AND COALESCE(shipstation_sync_attempts, 0) < ${MAX_SYNC_ATTEMPTS}
      AND (shipstation_claimed_at IS NULL OR shipstation_claimed_at < now() - interval '5 minutes')
    RETURNING shipstation_sync_attempts AS attempts`);
  if (claimed.length === 0) return "nothing";

  let order: any = { id };
  try {
    order = await loadOrder(payload, id);

    let orderKey = orderKeyFor(id);
    if (order.shipstationOrderId) {
      const remote = await fetchRemoteOrder(config, order.shipstationOrderId);
      if (remote) assertOurs(remote, id);
      // ShipStation never reopens a cancelled order, so a replacement needs a key of its own.
      orderKey = !remote || remote.orderStatus === "cancelled" ? orderKeyFor(id, order.shipstationOrderId) : remote.orderKey;
      if (remote?.orderStatus === "shipped") {
        await rowsOf(payload, sql`
          UPDATE orders SET shipstation_sync_status = 'synced', shipstation_sync_error = NULL,
            shipstation_sync_attempts = 0, shipstation_claimed_at = NULL
          WHERE id = ${id}`);
        return "done";
      }
    }

    const mapped = buildShipStationOrder(order, { orderKey, storeId: config.storeId, siteUrl });
    if (!mapped.ok) {
      const mayHaveOldCopy = !!order.shipstationOrderId || Number(claimed[0].attempts) > 1;
      return await markManual(
        payload, order, `This order was not sent to ShipStation. ${mapped.reason}`,
        (mayHaveOldCopy ? "First look for an older copy of this order in ShipStation and cancel it, so it can't ship twice. Then ship " : "Ship ") +
          'it by hand, or correct the order, tick "Send to ShipStation again" and save.',
        true
      );
    }

    // Creates the order, or updates it if an earlier try did arrive: the key makes repeats harmless.
    const created = await shipStationRequest<RemoteOrder>(config, "POST", "/orders/createorder", mapped.body);
    if (!created?.orderId || created.orderKey !== orderKey || created.orderStatus !== "awaiting_shipment") {
      throw new Error("ShipStation did not confirm the order.");
    }

    const [saved] = await rowsOf(payload, sql`
      UPDATE orders SET shipstation_sync_status = 'synced', shipstation_order_id = ${String(created.orderId)},
        shipstation_synced_at = now(), shipstation_sync_error = NULL, shipstation_sync_attempts = 0, shipstation_claimed_at = NULL
      WHERE id = ${id}
      RETURNING status`);
    // Cancelled or refunded while it was being sent.
    if (isReversed(saved)) return await cancelOrder(payload, id, { justReversed: true });

    const landedIn = created.advancedOptions?.storeId;
    if (landedIn && Number(landedIn) !== config.storeId) {
      await alertStaff(
        order, `ShipStation put this order in store ${landedIn}, not in our store ${config.storeId}.`,
        "Move it to the right store in ShipStation, and check the SHIPSTATION_STORE_ID setting."
      );
    }
    return "done";
  } catch (err) {
    return recordFailure(
      payload, order, err, "If the order is still paid, check that it is in ShipStation. If it isn't, add it there by hand.", true
    );
  }
}

/** Finds an order whose "created" answer never reached us. */
async function findRemoteByKey(config: ShipStationConfig, order: any): Promise<RemoteOrder | null> {
  const params = new URLSearchParams({
    orderNumber: String(order.orderNumber || order.id), storeId: String(config.storeId), pageSize: "100",
  });
  const result = await shipStationRequest<{ orders?: RemoteOrder[] }>(config, "GET", `/orders?${params}`);
  return result?.orders?.find((o) => orderIdFromKey(o.orderKey) === Number(order.id) && o.orderStatus !== "cancelled") ?? null;
}

/** Cancels the ShipStation copy of an order that was cancelled or refunded here. */
export async function cancelOrder(payload: Payload, id: Id, options: { justReversed?: boolean } = {}): Promise<Outcome> {
  const config = getShipStationConfig();
  if (!config) return "nothing";

  const [claimed] = await rowsOf(payload, sql`
    UPDATE orders o SET shipstation_claimed_at = now(),
      shipstation_sync_attempts = CASE WHEN ${!!options.justReversed}::boolean THEN 1 ELSE COALESCE(o.shipstation_sync_attempts, 0) + 1 END
    FROM (SELECT id, shipstation_sync_status AS sync_status, shipstation_sync_attempts AS attempts FROM orders WHERE id = ${id} FOR UPDATE) before
    WHERE o.id = before.id AND o.status IN ('cancelled', 'refunded')
      AND (o.shipstation_sync_status IN ('pending', 'failed', 'synced')
        OR (${!!options.justReversed}::boolean AND o.shipstation_sync_status = 'manual'))
      AND (${!!options.justReversed}::boolean OR COALESCE(o.shipstation_sync_attempts, 0) < ${MAX_SYNC_ATTEMPTS})
      AND (o.shipstation_claimed_at IS NULL OR o.shipstation_claimed_at < now() - interval '5 minutes')
    RETURNING before.sync_status, before.attempts`);
  if (!claimed) return "nothing";

  const finish = (status: "cancelled" | "skipped") => rowsOf(payload, sql`
    UPDATE orders SET shipstation_sync_status = ${status}, shipstation_sync_error = NULL,
      shipstation_sync_attempts = 0, shipstation_claimed_at = NULL
    WHERE id = ${id}`);

  let order: any = { id };
  try {
    order = await loadOrder(payload, id);
    // Only an order that is still untouched is certain not to be in ShipStation.
    const mayExist = !!order.shipstationOrderId || claimed.sync_status !== "pending" || Number(claimed.attempts) > 0;
    if (!mayExist) {
      await finish("skipped");
      return "nothing";
    }

    let remote = order.shipstationOrderId ? await fetchRemoteOrder(config, order.shipstationOrderId) : null;
    if (!remote || remote.orderStatus === "cancelled") {
      // There may be a copy, or a replacement, whose confirmation never reached us.
      remote = (await findRemoteByKey(config, order)) ?? remote;
      const sendUncertain = claimed.sync_status === "failed" || claimed.sync_status === "pending";
      if (options.justReversed && sendUncertain && (!remote || remote.orderStatus === "cancelled")) {
        // The last try may still be on its way, so let the cron job look once more.
        throw new Error("The order was not found in ShipStation yet. Checking again later.");
      }
    }
    if (!remote) {
      await finish(order.shipstationOrderId ? "cancelled" : "skipped");
      return "done";
    }
    assertOurs(remote, id);
    if (remote.orderStatus === "shipped") {
      return await markManual(
        payload, order, `This order was ${order.status}, but ShipStation says it has already shipped.`,
        "Try to stop the package with the carrier, or arrange a return."
      );
    }
    if (remote.orderStatus !== "cancelled") {
      // createorder takes no partial updates, so the whole order goes back with a new status.
      const result = await shipStationRequest<RemoteOrder>(config, "POST", "/orders/createorder", {
        ...remote, orderStatus: "cancelled",
      });
      if (result?.orderStatus !== "cancelled") throw new Error("ShipStation did not confirm the cancellation.");
    }
    await finish("cancelled");
    return "done";
  } catch (err) {
    return recordFailure(payload, order, err, "Cancel this order in ShipStation by hand so it isn't shipped.");
  }
}

/** Staff ticked "Send to ShipStation again". */
export async function retryOrder(payload: Payload, id: Id): Promise<void> {
  const ready = await rowsOf(payload, sql`
    UPDATE orders SET shipstation_retry = false, shipstation_sync_status = 'pending', shipstation_sync_attempts = 0,
      shipstation_sync_error = NULL, shipstation_claimed_at = NULL
    WHERE id = ${id} AND shipstation_retry = true AND payment_status = 'captured' AND status IN ('pending', 'paid')
    RETURNING id`);
  if (ready.length > 0) {
    await pushOrder(payload, id);
    return;
  }
  await rowsOf(payload, sql`
    UPDATE orders SET shipstation_retry = false,
      shipstation_sync_error = 'Not sent: only a paid order that has not been shipped, cancelled or refunded can be sent.'
    WHERE id = ${id} AND shipstation_retry = true`);
}

/** Emails the tracking details once. If delivery fails, the cron job tries again for a few hours. */
async function sendShippedEmail(payload: Payload, id: Id): Promise<void> {
  const claimed = await rowsOf(payload, sql`
    UPDATE orders SET shipped_email_sent_at = now()
    WHERE id = ${id} AND shipped_email_sent_at IS NULL AND status IN ('shipped', 'completed') AND tracking_number IS NOT NULL
    RETURNING id`);
  if (claimed.length === 0) return;
  let sent = false;
  try {
    const order = await loadOrder(payload, id);
    sent = await sendOrderNotice(order, payload, {
      kind: "shipped", trackingLink: trackingUrl(order), carrier: order.carrier, trackingNumber: order.trackingNumber,
    });
  } finally {
    if (!sent) await rowsOf(payload, sql`UPDATE orders SET shipped_email_sent_at = NULL WHERE id = ${id}`);
  }
}

const isOutgoing = (s: RemoteShipment) => !s.voided && !s.voidDate && !s.isReturnLabel;
const isLive = (s: RemoteShipment) => isOutgoing(s) && !!s.trackingNumber?.trim();

const latest = (shipments: RemoteShipment[]): RemoteShipment | null =>
  shipments.filter(isLive).sort((a, b) => String(b.createDate ?? "").localeCompare(String(a.createDate ?? "")))[0] ?? null;

/** Saves a shipment on its order, marks the order shipped and emails the customer. */
async function applyShipment(payload: Payload, config: ShipStationConfig, id: Id, incoming: RemoteShipment): Promise<void> {
  const [current] = await rowsOf(payload, sql`SELECT order_number, tracking_number FROM orders WHERE id = ${id}`);
  if (!current) return;

  let shipment: RemoteShipment = incoming;
  const known: string | null = current.tracking_number;
  if (known && known !== incoming.trackingNumber?.trim()) {
    // A second label. Look at all of them, so an old notification can't bring back an old number.
    const all = await listShipments(config, "shipments", { orderId: String(incoming.orderId), pageSize: "100" });
    const sameOrder = all.filter((s) => String(s.orderId) === String(incoming.orderId));
    shipment = latest([...sameOrder, incoming]) ?? incoming;
  }
  const number = shipment.trackingNumber!.trim();
  const carrier = carrierName(shipment.carrierCode);

  const [changed] = await rowsOf(payload, sql`
    UPDATE orders o SET carrier = ${carrier}, tracking_number = ${number}, shipped_at = COALESCE(o.shipped_at, now()),
      status = CASE WHEN o.status IN ('pending', 'paid', 'fulfilled') THEN 'shipped' ELSE o.status END,
      fulfillment_status = 'fulfilled', updated_at = now()
    FROM (SELECT id, tracking_number, shipped_email_sent_at FROM orders WHERE id = ${id} FOR UPDATE) before
    WHERE o.id = before.id
      AND (before.tracking_number IS DISTINCT FROM ${number} OR o.status IN ('pending', 'paid', 'fulfilled'))
    RETURNING o.status, before.tracking_number AS old_number, before.shipped_email_sent_at AS emailed`);

  const order = { id, orderNumber: current.order_number };
  if (changed?.status === "cancelled" || changed?.status === "refunded") {
    await alertStaff(
      order, `This order is ${changed.status}, but a ${carrier} label (${number}) was made for it in ShipStation.`,
      "If the package hasn't left, void the label. If it has, ask the carrier to stop it."
    );
    return;
  }
  if (changed?.old_number && changed.old_number !== number && changed.emailed) {
    await alertStaff(
      order, `The tracking number changed from ${changed.old_number} to ${number} after the customer was emailed.`,
      'To send the new number, tick "Send tracking email" on the order and save.'
    );
    return;
  }
  await sendShippedEmail(payload, id);
}

/** Someone chose "mark as shipped" in ShipStation without a tracking number, such as for a pickup. */
async function applyUntrackedShipment(payload: Payload, id: Id): Promise<void> {
  const [changed] = await rowsOf(payload, sql`
    UPDATE orders SET status = 'shipped', fulfillment_status = 'fulfilled', shipped_at = COALESCE(shipped_at, now()), updated_at = now()
    WHERE id = ${id} AND status IN ('pending', 'paid', 'fulfilled') AND tracking_number IS NULL
    RETURNING order_number`);
  if (!changed) return;
  await alertStaff(
    { id, orderNumber: changed.order_number }, "This order was marked as shipped in ShipStation without a tracking number.",
    'The customer has not been emailed. To email them, add a tracking link to the order, tick "Send tracking email" and save.'
  );
}

/** Picks out our orders and applies the newest label of each. Everything else is another site's. */
async function applyShipments(payload: Payload, config: ShipStationConfig, shipments: RemoteShipment[]): Promise<number> {
  const withoutKey = shipments.filter((s) => !s.orderKey && Number.isSafeInteger(Number(s.orderId)) && isOutgoing(s));
  const linked = new Map<string, number>();
  for (const remoteId of new Set(withoutKey.map((s) => String(s.orderId)))) {
    const [row] = await rowsOf(payload, sql`SELECT id FROM orders WHERE shipstation_order_id = ${remoteId} LIMIT 1`);
    if (row) linked.set(remoteId, Number(row.id));
  }

  const byOrder = new Map<number, RemoteShipment[]>();
  for (const shipment of shipments) {
    const id = shipment.orderKey ? orderIdFromKey(shipment.orderKey) : linked.get(String(shipment.orderId));
    if (id) byOrder.set(id, [...(byOrder.get(id) ?? []), shipment]);
  }

  let applied = 0;
  let firstError: unknown = null;
  for (const [id, list] of byOrder) {
    const shipment = latest(list);
    if (!shipment && !list.some(isOutgoing)) continue;
    try {
      if (shipment) await applyShipment(payload, config, id, shipment);
      else await applyUntrackedShipment(payload, id);
      applied++;
    } catch (err) {
      if (err instanceof ShipStationError && err.rateLimited) throw err;
      console.error(`ShipStation: could not save the shipment for order ${id}:`, err);
      firstError ??= err;
    }
  }
  if (firstError) throw firstError;
  return applied;
}

/** Handles a "shipped" webhook. Returns false when the message isn't one we act on. */
export async function handleShipNotification(payload: Payload, config: ShipStationConfig, resourceUrl: unknown): Promise<boolean> {
  const resource = parseResourceUrl(resourceUrl);
  if (!resource) return false;
  await applyShipments(payload, config, await listShipments(config, resource.kind, { batchId: resource.batchId, pageSize: "500" }));
  return true;
}

/** The half-hourly job: retries what failed and picks up shipments whose webhook never arrived. */
export async function runShipStationSync(payload: Payload) {
  const config = getShipStationConfig();
  if (!config) return { configured: false as const };
  const summary = { configured: true as const, sent: 0, cancelled: 0, shipped: 0, failed: 0, rateLimited: false };

  const unclaimed = sql`(shipstation_claimed_at IS NULL OR shipstation_claimed_at < now() - interval '5 minutes')
    AND COALESCE(shipstation_sync_attempts, 0) < ${MAX_SYNC_ATTEMPTS}`;
  // Ten in total: one can take three requests, and the 40 a minute are shared with the other websites.
  const toCancel = await rowsOf(payload, sql`
    SELECT id FROM orders WHERE status IN ('cancelled', 'refunded')
      AND shipstation_sync_status IN ('pending', 'failed', 'synced') AND ${unclaimed} ORDER BY id LIMIT 10`);
  const toSend = await rowsOf(payload, sql`
    SELECT id FROM orders WHERE payment_status = 'captured' AND status IN ('pending', 'paid')
      AND shipstation_sync_status IN ('pending', 'failed') AND ${unclaimed} ORDER BY id LIMIT 10`);

  const jobs = [...toCancel.map((r) => ({ id: r.id, run: cancelOrder })), ...toSend.map((r) => ({ id: r.id, run: pushOrder }))];
  for (const job of jobs.slice(0, 10)) {
    const outcome = await job.run(payload, job.id);
    if (outcome === "done") summary[job.run === cancelOrder ? "cancelled" : "sent"]++;
    if (outcome === "failed") summary.failed++;
    if (outcome === "rate_limited") return { ...summary, rateLimited: true };
  }

  // Orders waiting to ship, and those shipped in the last week, whose label may have been replaced.
  const [watched] = await rowsOf(payload, sql`
    SELECT count(*)::int AS total, LEAST(min(shipstation_synced_at), now() - interval '7 days') AS since FROM orders
    WHERE shipstation_sync_status = 'synced'
      AND (status IN ('pending', 'paid', 'fulfilled') OR shipped_at > now() - interval '7 days')`);
  if (watched.total > 0) {
    // Look back as far as the longest-waiting order, but no more than two months.
    const since = Math.max(new Date(watched.since).getTime(), Date.now() - 60 * 24 * 60 * 60 * 1000);
    const createDateStart = toPacificTime(new Date(since)).replace("T", " ");
    const query = { createDateStart, sortBy: "CreateDate", sortDir: "DESC", pageSize: "500" };
    try {
      const labels = await listShipments(config, "shipments", { ...query, storeId: String(config.storeId) });
      // Orders marked shipped by hand. This list can't be limited to one store, so keep it short.
      const byHand = await listShipments(config, "fulfillments", query, 2);
      summary.shipped = await applyShipments(payload, config, [...labels, ...byHand]);
    } catch (err) {
      if (err instanceof ShipStationError && err.rateLimited) return { ...summary, rateLimited: true };
      console.error("ShipStation: checking for shipments failed:", err);
      summary.failed++;
    }
  }

  const unsent = await rowsOf(payload, sql`
    SELECT id FROM orders WHERE shipped_email_sent_at IS NULL AND shipstation_order_id IS NOT NULL AND tracking_number IS NOT NULL
      AND status IN ('shipped', 'completed') AND shipped_at > now() - interval '6 hours' ORDER BY id LIMIT 10`);
  for (const row of unsent) await sendShippedEmail(payload, row.id);

  return summary;
}
