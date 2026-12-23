import { emailLayout, emailHeading, emailParagraph, SITE_URL } from "../layout";
import { escapeHtml } from "../escapeHtml";
import { ADMIN_ORDERS_PATH } from "@/lib/shipstation/config";

/** Tells staff that an order needs a person, because ShipStation can't handle it by itself. */
export function generateShipStationAlertEmail(args: {
  orderId: string | number;
  orderNumber: string;
  problem: string;
  whatToDo: string;
}): { subject: string; html: string } {
  const subject = `Shipping: order #${args.orderNumber} needs attention`;
  const html = emailLayout({
    title: subject,
    bodyHtml: `
      ${emailHeading(`Order #${escapeHtml(args.orderNumber)} needs attention`, "#B91C1C")}
      ${emailParagraph(escapeHtml(args.problem))}
      ${emailParagraph(`<strong>What to do:</strong> ${escapeHtml(args.whatToDo)}`, { mb: 0 })}
    `,
    button: { label: "Open Order", href: `${SITE_URL}${ADMIN_ORDERS_PATH}/${args.orderId}` },
  });
  return { subject, html };
}
