import type { Payload } from "payload";
import { sql } from "@payloadcms/db-postgres/drizzle";
import { finalizeOrder } from "@/lib/orders/lifecycle";
import { lockSavedOrder, type SavedOrderState } from "@/lib/orders/afterSave";
import { alertStaff, cancelOrder, pushOrder, retryOrder } from "@/lib/shipstation/sync";
import { trackingUrl } from "@/lib/shipstation/tracking";
import { sendOrderNotice } from "./orderNotice";

const MANUAL_PAYMENT_METHODS = new Set(["zelle", "venmo", "cashapp", "amex", "circoflows", "stripe_link"]);

/** New order placed via a manual/no-webhook payment method: invoice immediately, since there may be
 * no later "payment captured" step for a long time. */
export async function sendNewOrderEmail(doc: any, payload: Payload): Promise<void> {
  if (!MANUAL_PAYMENT_METHODS.has(doc.paymentMethod)) return;
  await sendOrderNotice(doc, payload, { kind: "confirmation" }, true);
}

/** True when this save needs work afterwards: a confirmed payment, an email or a ShipStation change. */
export function hasOrderFollowUp(doc: any, previousDoc: any): boolean {
  return (
    (previousDoc.paymentStatus !== "captured" && doc.paymentStatus === "captured") ||
    (previousDoc.status !== doc.status && (doc.status === "refunded" || doc.status === "cancelled")) ||
    (!!doc.sendTrackingEmail && !previousDoc.sendTrackingEmail) ||
    !!doc.shipstationRetry ||
    hasUnsentCustomerNote(doc)
  );
}

const hasUnsentCustomerNote = (doc: any): boolean =>
  (Array.isArray(doc.notes) ? doc.notes : []).some((n: any) => n?.type === "customer" && !n.isEmailed);

/**
 * Everything that follows a saved order update: finalizing a confirmed payment, the customer emails
 * (confirmed, refunded, cancelled, shipped, and admin notes to the customer) and ShipStation.
 *
 * Must run through runAfterSave, never awaited in the hook: it updates the order row. Each step first
 * claims its flag with one atomic UPDATE, so racing saves send an email once, and a save that was
 * rolled back sends nothing.
 */
export async function handleSavedOrder(args: { doc: any; previousDoc: any; payload: Payload }): Promise<void> {
  const { doc, previousDoc, payload } = args;

  const saved = await lockSavedOrder(payload, doc.id);
  if (!saved) return;

  await sendOrderEmails(doc, previousDoc, saved, payload).catch((err) =>
    console.error(`Order ${doc.id} emails failed:`, err)
  );

  // Last, so a slow or unreachable ShipStation never holds up an email. The cron job retries failures.
  if (doc.shipstationRetry) await retryOrder(payload, doc.id);
  if (saved.status === "cancelled" || saved.status === "refunded") {
    if (previousDoc.status !== saved.status) await cancelOrder(payload, doc.id, { justReversed: true });
  } else if (!doc.shipstationRetry && previousDoc.paymentStatus !== "captured" && saved.paymentStatus === "captured") {
    await pushOrder(payload, doc.id);
  }
}

async function sendOrderEmails(doc: any, previousDoc: any, saved: SavedOrderState, payload: Payload): Promise<void> {
  const db = (payload.db as any).drizzle;

  // Payment just confirmed (webhook, client-side sync or "Mark as paid", whichever lands first).
  if (previousDoc.paymentStatus !== "captured" && doc.paymentStatus === "captured") {
    if (await finalizeOrder(payload, doc)) {
      await sendOrderNotice(doc, payload, { kind: "confirmation" }, true);
    }
  }

  if (previousDoc.status !== "refunded" && doc.status === "refunded" && saved.status === "refunded") {
    await sendOrderNotice(doc, payload, { kind: "refunded" });
  }

  if (previousDoc.status !== "cancelled" && doc.status === "cancelled" && saved.status === "cancelled") {
    const wasEverPaid = previousDoc.paymentStatus === "captured" || previousDoc.paymentStatus === "authorized";
    await sendOrderNotice(doc, payload, { kind: wasEverPaid ? "cancelled" : "payment_failed" });
  }

  // Admin ticked "send tracking email": untick it and send once.
  if (doc.sendTrackingEmail && !previousDoc.sendTrackingEmail) {
    const claim = await db.execute(sql`
      UPDATE orders SET send_tracking_email = false, shipped_email_sent_at = now()
      WHERE id = ${doc.id} AND send_tracking_email = true
      RETURNING id`);
    if ((claim.rows?.length ?? 0) > 0) {
      const sent = await sendOrderNotice(doc, payload, {
        kind: "shipped", trackingLink: trackingUrl(doc), carrier: doc.carrier, trackingNumber: doc.trackingNumber,
      });
      if (!sent) {
        await db.execute(sql`UPDATE orders SET shipped_email_sent_at = NULL WHERE id = ${doc.id}`);
        await alertStaff(doc, "The tracking email to the customer could not be delivered.", 'Tick "Send tracking email" on the order and save to try again.');
      }
    }
  }

  // Any "message to customer" note that hasn't been emailed yet.
  if (hasUnsentCustomerNote(doc)) {
    const claim = await db.execute(sql`
      UPDATE orders_notes SET is_emailed = true
      WHERE _parent_id = ${doc.id} AND type = 'customer' AND is_emailed IS NOT TRUE
      RETURNING note, _order`);
    const notes = [...(claim.rows ?? [])].sort((a: any, b: any) => a._order - b._order);
    for (const row of notes as any[]) {
      await sendOrderNotice(doc, payload, { kind: "custom_note", note: row.note });
    }
  }
}

/**
 * The order as the admin form should show it after saving. The form keeps whatever the save returns,
 * so a tick left on here would be saved again next time and, say, email the customer twice.
 */
export function withOneTimeFlagsCleared(doc: any): any {
  return {
    ...doc,
    sendTrackingEmail: false,
    shipstationRetry: false,
    notes: Array.isArray(doc.notes)
      ? doc.notes.map((n: any) => (n?.type === "customer" ? { ...n, isEmailed: true } : n))
      : doc.notes,
  };
}
