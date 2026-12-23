const CARRIERS: Array<{ codes: string[]; name: string; url: (n: string) => string }> = [
  { codes: ["stamps_com", "usps", "endicia", "express_1"], name: "USPS", url: (n) => `https://tools.usps.com/go/TrackConfirmAction?tLabels=${n}` },
  { codes: ["ups", "ups_walleted"], name: "UPS", url: (n) => `https://www.ups.com/track?tracknum=${n}` },
  { codes: ["fedex", "fedex_walleted"], name: "FedEx", url: (n) => `https://www.fedex.com/fedextrack/?trknbr=${n}` },
  { codes: ["dhl_express", "dhl_express_worldwide"], name: "DHL Express", url: (n) => `https://www.dhl.com/en/express/tracking.html?AWB=${n}` },
  { codes: ["ontrac"], name: "OnTrac", url: (n) => `https://www.ontrac.com/tracking/?number=${n}` },
];

/** Turns ShipStation's carrier code into the name customers know. Unknown codes are kept readable. */
export function carrierName(code: string | null | undefined): string {
  const clean = (code ?? "").trim().toLowerCase();
  const known = CARRIERS.find((c) => c.codes.includes(clean));
  // ShipStation's "other" says nothing a customer could use.
  if (clean === "other") return "";
  return known?.name ?? clean.replace(/_/g, " ").toUpperCase();
}

/** A link staff typed in wins; otherwise it is worked out from the carrier and tracking number. */
export function trackingUrl(order: {
  trackingLink?: string | null;
  carrier?: string | null;
  trackingNumber?: string | null;
}): string | null {
  if (order.trackingLink) return order.trackingLink;
  if (!order.trackingNumber) return null;
  const carrier = CARRIERS.find((c) => c.name === order.carrier);
  return carrier ? carrier.url(encodeURIComponent(order.trackingNumber)) : null;
}
