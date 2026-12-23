import { ADMIN_ORDERS_PATH, ORDER_KEY_PREFIX, SHIPSTATION_SOURCE } from "./config";

const STATES: Record<string, string> = {
  alabama: "AL", alaska: "AK", arizona: "AZ", arkansas: "AR", california: "CA", colorado: "CO", connecticut: "CT",
  delaware: "DE", "district of columbia": "DC", florida: "FL", georgia: "GA", hawaii: "HI", idaho: "ID",
  illinois: "IL", indiana: "IN", iowa: "IA", kansas: "KS", kentucky: "KY", louisiana: "LA", maine: "ME",
  maryland: "MD", massachusetts: "MA", michigan: "MI", minnesota: "MN", mississippi: "MS", missouri: "MO",
  montana: "MT", nebraska: "NE", nevada: "NV", "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM",
  "new york": "NY", "north carolina": "NC", "north dakota": "ND", ohio: "OH", oklahoma: "OK", oregon: "OR",
  pennsylvania: "PA", "rhode island": "RI", "south carolina": "SC", "south dakota": "SD", tennessee: "TN",
  texas: "TX", utah: "UT", vermont: "VT", virginia: "VA", washington: "WA", "west virginia": "WV",
  wisconsin: "WI", wyoming: "WY", "puerto rico": "PR", guam: "GU", "virgin islands": "VI",
  "american samoa": "AS", "northern mariana islands": "MP",
};
// The last three are military addresses (APO/FPO/DPO), which USPS delivers as domestic mail.
const STATE_CODES = new Set([...Object.values(STATES), "AA", "AE", "AP"]);
const US_NAMES = new Set(["us", "usa", "united states", "united states of america"]);

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");
const money = (value: unknown): number => Math.round((Number(value) || 0) * 100) / 100;

export type AddressCheck =
  | { ok: true; address: { street1: string; street2: string; city: string; state: string; postalCode: string; country: "US" } }
  | { ok: false; reason: string };

/** Country and state are free text at checkout, so they are cleaned up and checked here. */
export function checkUsAddress(raw: any): AddressCheck {
  const country = text(raw?.country).toLowerCase().replace(/\./g, "");
  if (!country) return { ok: false, reason: "The shipping address has no country." };
  if (!US_NAMES.has(country)) return { ok: false, reason: `International address (${text(raw.country)}).` };

  const typedState = text(raw?.state).replace(/\./g, "");
  const state = STATES[typedState.toLowerCase()] ?? typedState.toUpperCase();
  const postalCode = text(raw?.postalCode);
  const problems: string[] = [];
  if (!text(raw?.line1)) problems.push("street is missing");
  if (!text(raw?.city)) problems.push("city is missing");
  if (!STATE_CODES.has(state)) problems.push(typedState ? `state "${typedState}" isn't recognised` : "state is missing");
  if (!/^\d{5}(-\d{4})?$/.test(postalCode)) problems.push(postalCode ? `ZIP code "${postalCode}" isn't valid` : "ZIP code is missing");
  if (problems.length > 0) return { ok: false, reason: `The shipping address can't be used: ${problems.join(", ")}.` };

  return {
    ok: true,
    address: { street1: text(raw.line1), street2: text(raw.line2), city: text(raw.city), state, postalCode, country: "US" },
  };
}

/** `tsl-12`, or `tsl-12-r987` when the first ShipStation order (987) was cancelled and can't be reused. */
export const orderKeyFor = (orderId: number | string, replaces?: number | string | null): string =>
  `${ORDER_KEY_PREFIX}${orderId}${replaces ? `-r${replaces}` : ""}`;

const KEY_PATTERN = new RegExp(`^${ORDER_KEY_PREFIX}(\\d{1,9})(?:-r\\d+)?$`);

/** Our order id, or null for an order that belongs to another website in the shared account. */
export function orderIdFromKey(key: unknown): number | null {
  const match = typeof key === "string" ? KEY_PATTERN.exec(key) : null;
  return match ? Number(match[1]) : null;
}

/** ShipStation reads dates as US Pacific time, without a time zone. */
export function toPacificTime(value: string | Date): string {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Los_Angeles",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).format(new Date(value));
  return parts.replace(" ", "T");
}

/** "10mg · 10-Kit": every option value, so a packer can always tell a single vial from a kit. */
export const variantLabel = (variant: any): string =>
  (variant?.options ?? []).map((o: any) => text(o?.value)).filter(Boolean).join(" · ");

/**
 * Names and SKUs come from the catalog. The copies saved on the order started out in the customer's
 * browser, so they are only used when the product has since been deleted.
 */
function buildItems(order: any) {
  const items: any[] = (order.items ?? []).map((item: any, index: number) => {
    const product = item.product && typeof item.product === "object" ? item.product : null;
    const catalogVariant = product?.hasVariants ? (product.variants ?? []).find((v: any) => v.sku === item.variant) : null;
    const name = text(product?.name) || text(item.productSnapshot?.name) || "Product";
    const variant = product && !product.hasVariants ? "" : variantLabel(catalogVariant) || text(item.variantTitle);
    return {
      lineItemKey: String(item.id ?? index + 1),
      sku: (product && !product.hasVariants ? text(product.sku) : text(item.variant)) || undefined,
      name: (variant && variant.toUpperCase() !== "DEFAULT" ? `${name} - ${variant}` : name).slice(0, 200),
      quantity: Number(item.quantity),
      unitPrice: money(item.price),
    };
  });
  // Shown as non-physical lines, so ShipStation's total matches what the customer paid.
  const adjust = (key: string, name: string, unitPrice: number) =>
    unitPrice !== 0 && items.push({ lineItemKey: key, name, quantity: 1, unitPrice, adjustment: true });
  adjust("discount", order.couponCode ? `Discount (${order.couponCode})` : "Discount", -money(order.discountTotal));
  adjust("fees", "Processing fees", money(order.feeTotal));

  // A percentage discount and a percentage fee can both round, which leaves the lines a cent off.
  const lines = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const gap = money(money(order.total) - lines - money(order.shippingTotal) - money(order.taxTotal));
  const last = items[items.length - 1];
  if (last?.adjustment && Math.abs(gap) <= 0.02) last.unitPrice = money(last.unitPrice + gap);
  return items;
}

export type MappedOrder = { ok: true; body: Record<string, unknown> } | { ok: false; reason: string };

/** Builds the createorder request. The customer's email is left out so the shared account can't email them. */
export function buildShipStationOrder(order: any, options: { orderKey: string; storeId: number; siteUrl: string }): MappedOrder {
  const checked = checkUsAddress(order.shippingAddress);
  if (!checked.ok) return checked;
  const name = `${text(order.customerFirstName)} ${text(order.customerLastName)}`.trim();
  if (!name) return { ok: false, reason: "The order has no customer name." };
  if (!Array.isArray(order.items) || order.items.length === 0) return { ok: false, reason: "The order has no items." };
  if (order.items.some((i: any) => !Number.isSafeInteger(Number(i.quantity)) || Number(i.quantity) < 1)) {
    return { ok: false, reason: "An item on the order has an invalid quantity." };
  }

  const phone = text(order.customerPhone) || undefined;
  const shipTo = { name, ...checked.address, phone };
  const billing = checkUsAddress(order.billingAddress);
  return {
    ok: true,
    body: {
      orderNumber: String(order.orderNumber || order.id).slice(0, 50),
      orderKey: options.orderKey,
      orderDate: toPacificTime(order.createdAt),
      orderStatus: "awaiting_shipment",
      billTo: billing.ok ? { name, ...billing.address, phone } : shipTo,
      shipTo,
      items: buildItems(order),
      amountPaid: money(order.total),
      taxAmount: money(order.taxTotal),
      shippingAmount: money(order.shippingTotal),
      customerNotes: text(order.customerNote) || undefined,
      internalNotes: `${options.siteUrl}${ADMIN_ORDERS_PATH}/${order.id}`,
      requestedShippingService: text(order.shippingMethod) || undefined,
      advancedOptions: { storeId: options.storeId, source: SHIPSTATION_SOURCE },
    },
  };
}

/**
 * Turns a webhook's `resource_url` into a request we make ourselves. Only the list name and batch id
 * are taken from it, so a forged URL can't send our credentials anywhere else.
 */
export function parseResourceUrl(raw: unknown): { kind: "shipments" | "fulfillments"; batchId: string } | null {
  if (typeof raw !== "string") return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  // ShipStation numbers some of its API servers (ssapi6.shipstation.com).
  if (url.protocol !== "https:" || !/^ssapi\d*\.shipstation\.com$/.test(url.hostname) || url.port || url.username) return null;
  const kind = url.pathname.replace(/\/+$/, "").slice(1).toLowerCase();
  const batchId = [...url.searchParams].find(([key]) => key.toLowerCase() === "batchid")?.[1] ?? "";
  if ((kind !== "shipments" && kind !== "fulfillments") || !/^[\w-]{1,64}$/.test(batchId)) return null;
  return { kind, batchId };
}
