import type { Payload } from "payload";
import { sendTrackedEmail } from "./sendTrackedEmail";
import { generateOrderEmail, type OrderEmailNotice } from "./templates/orderInvoice";
import { ADMIN_EMAIL } from "./layout";

async function resolveRecipientEmail(doc: any, payload: Payload): Promise<string | null> {
  if (doc.guestEmail) return doc.guestEmail;
  const ownerId = typeof doc.owner === "object" ? doc.owner?.id : doc.owner;
  if (!ownerId) return null;
  const user = await payload.findByID({ collection: "users", id: ownerId, overrideAccess: true }).catch(() => null);
  return user?.email ?? null;
}

/** Emails the customer about one order. Returns false only when a delivery was tried and failed. */
export async function sendOrderNotice(
  doc: any,
  payload: Payload,
  notice: OrderEmailNotice,
  bccAdmin = false
): Promise<boolean> {
  const to = await resolveRecipientEmail(doc, payload);
  if (!to) return true;
  const { subject, html } = generateOrderEmail(doc, notice, to);
  const { success } = await sendTrackedEmail({ to, subject, html, bcc: bccAdmin ? ADMIN_EMAIL : undefined });
  return success;
}
