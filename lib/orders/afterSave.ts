import type { Payload } from "payload";
import { after } from "next/server";
import { sql } from "@payloadcms/db-postgres/drizzle";

/**
 * Runs follow-up work for an order once the save that triggered it is over.
 *
 * Payload calls `afterChange` while the save's transaction is still open, so the order row is still
 * locked. Anything awaited there that updates the same order on another connection waits for the
 * save, while the save waits for the hook: both hang forever, and Postgres can't detect it.
 * So hooks must hand such work to this function and never await it.
 *
 * Inside a request the work runs after the response is sent. In a script there is no request, so it
 * starts right away; `lockSavedOrder` then makes it wait for the save.
 */
export function runAfterSave(label: string, work: () => Promise<void>): void {
  const task = () => work().catch((err) => console.error(`${label} failed:`, err));
  try {
    after(task);
  } catch {
    // `after` throws when called outside a request (scripts, Payload CLI).
    void task();
  }
}

export type SavedOrderState = { status: string; paymentStatus: string };

/**
 * Waits for any save in progress on this order, then returns what was really stored. A save that was
 * rolled back shows its old values here, so callers can skip side effects for a change that never
 * happened. Returns null if the order no longer exists.
 */
export async function lockSavedOrder(payload: Payload, orderId: string | number): Promise<SavedOrderState | null> {
  const result = await (payload.db as any).drizzle.execute(sql`
    SELECT status, payment_status FROM orders WHERE id = ${orderId} FOR UPDATE`);
  const row = result.rows?.[0];
  return row ? { status: row.status, paymentStatus: row.payment_status } : null;
}
