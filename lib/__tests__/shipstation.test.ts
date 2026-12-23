import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { listShipments, ShipStationError, shipStationRequest } from "../shipstation/client";
import { getShipStationConfig, secretsMatch, webhookToken } from "../shipstation/config";
import { buildShipStationOrder, checkUsAddress, orderIdFromKey, orderKeyFor, parseResourceUrl, toPacificTime } from "../shipstation/mapOrder";
import { carrierName, trackingUrl } from "../shipstation/tracking";
import { planWebhooks } from "../shipstation/webhookPlan";

const realFetch = globalThis.fetch;
afterEach(() => void (globalThis.fetch = realFetch));

const config = { apiKey: "key", apiSecret: "secret", storeId: 77 };
const address = { line1: "1 Main St", city: "Austin", state: "Texas", postalCode: "78701", country: "US" };
const order = {
  id: 12, orderNumber: "1012", createdAt: "2026-12-24T10:00:00.000Z", customerFirstName: "Ann", customerLastName: "Lee",
  guestEmail: "ann@example.test", shippingAddress: address, billingAddress: address, shippingMethod: "Express Shipping",
  couponCode: "TEN", discountTotal: 10, feeTotal: 3, shippingTotal: 25, taxTotal: 0, total: 218,
  items: [{
    id: "a", variant: "BPC-10K", variantTitle: "Kit of 10", price: 100, quantity: 2, productSnapshot: { name: "BPC-157" },
    product: {
      name: "BPC-157", hasVariants: true,
      variants: [
        { sku: "BPC-1V", options: [{ key: "Size", value: "5mg" }, { key: "Pack", value: "1 Vial" }] },
        { sku: "BPC-10K", options: [{ key: "Size", value: "5mg" }, { key: "Pack", value: "10-Kit" }] },
      ],
    },
  }],
};
const options = { orderKey: "tsl-12", storeId: 77, siteUrl: "https://shop.example" };

test("the integration is off until every setting is present and valid", () => {
  const full = { SHIPSTATION_API_KEY: "k", SHIPSTATION_API_SECRET: "s", SHIPSTATION_STORE_ID: "77" };
  assert.deepEqual(getShipStationConfig(full), { apiKey: "k", apiSecret: "s", storeId: 77 });
  for (const key of Object.keys(full)) assert.equal(getShipStationConfig({ ...full, [key]: "" }), null);
  assert.equal(getShipStationConfig({ ...full, SHIPSTATION_STORE_ID: "abc" }), null);
});

test("order keys round-trip and other sites' keys are never ours", () => {
  assert.equal(orderKeyFor(12), "tsl-12");
  assert.equal(orderKeyFor(12, 987), "tsl-12-r987");
  assert.equal(orderIdFromKey("tsl-12"), 12);
  assert.equal(orderIdFromKey("tsl-12-r987"), 12);
  for (const foreign of ["abc-12", "xtsl-12", "tsl-", "tsl-12x", "TSL-12", "12", "tsl-12-r", " tsl-12", "tsl-12\n", null, 12]) {
    assert.equal(orderIdFromKey(foreign), null, String(foreign));
  }
});

test("US addresses are cleaned up", () => {
  for (const country of ["US", "usa", "U.S.A.", "United States"]) {
    const result = checkUsAddress({ ...address, country });
    assert.ok(result.ok && result.address.state === "TX" && result.address.country === "US", country);
  }
  assert.ok(checkUsAddress({ ...address, state: "ae", postalCode: "09012-1234" }).ok, "military mail");
});

test("international and unusable addresses are refused with a reason", () => {
  const reason = (change: object) => {
    const result = checkUsAddress({ ...address, ...change });
    return result.ok ? "accepted" : result.reason;
  };
  assert.match(reason({ country: "Canada" }), /International.*Canada/);
  assert.match(reason({ country: "" }), /no country/);
  assert.match(reason({ state: "Texass" }), /state "Texass"/);
  assert.match(reason({ postalCode: "787" }), /ZIP code "787"/);
  assert.match(reason({ line1: " ", city: "" }), /street is missing, city is missing/);
  assert.equal(checkUsAddress(null).ok, false);
});

test("an order is mapped for our store, and its lines add up to what was paid", () => {
  const mapped = buildShipStationOrder(order, options);
  assert.ok(mapped.ok);
  const body = mapped.body as any;
  assert.equal(body.orderStatus, "awaiting_shipment");
  assert.equal(body.orderKey, "tsl-12");
  assert.equal(body.advancedOptions.storeId, 77);
  assert.equal(body.items[0].name, "BPC-157 - 5mg · 10-Kit");
  assert.equal(body.items[0].sku, "BPC-10K");
  const lines = body.items.reduce((sum: number, i: any) => sum + i.unitPrice * i.quantity, 0);
  assert.equal(lines + body.shippingAmount + body.taxAmount, body.amountPaid);
  assert.ok(!JSON.stringify(body).includes("ann@example.test"), "the customer's email is not sent");
});

test("what staff pack comes from the catalog, not from the customer's browser", () => {
  const item = (change: object) => {
    const mapped = buildShipStationOrder({ ...order, items: [{ ...order.items[0], ...change }] }, options);
    assert.ok(mapped.ok);
    return (mapped.body as any).items[0];
  };
  const faked = item({ variant: "BPC-1V", variantTitle: "60mg · 10-Kit", productSnapshot: { name: "Expensive" } });
  assert.equal(faked.name, "BPC-157 - 5mg · 1 Vial");
  assert.equal(faked.sku, "BPC-1V");
  const simple = item({ product: { name: "Water", sku: "WAT", hasVariants: false }, variant: "EXPENSIVE-10", variantTitle: "10-Kit" });
  assert.deepEqual([simple.name, simple.sku], ["Water", "WAT"]);
  assert.equal(item({ product: null }).name, "BPC-157 - Kit of 10", "a deleted product falls back to the saved copy");
});

test("a rounding cent is absorbed, but a real difference is never hidden", () => {
  const total = (change: object) => {
    const mapped = buildShipStationOrder({ ...order, ...change }, options);
    assert.ok(mapped.ok);
    const body = mapped.body as any;
    return Math.round((body.items.reduce((s: number, i: any) => s + i.unitPrice * i.quantity, 0) + body.shippingAmount) * 100) / 100;
  };
  assert.equal(total({ total: 218.01 }), 218.01);
  assert.equal(total({ total: 250 }), 218);
});

test("orders without a name, items or a valid quantity are refused", () => {
  assert.equal(buildShipStationOrder({ ...order, customerFirstName: "", customerLastName: null }, options).ok, false);
  assert.equal(buildShipStationOrder({ ...order, items: [] }, options).ok, false);
  assert.equal(buildShipStationOrder({ ...order, items: [{ ...order.items[0], quantity: -1 }] }, options).ok, false);
});

test("dates are written in US Pacific time", () => {
  assert.equal(toPacificTime("2026-12-24T07:30:00.000Z"), "2026-12-23T23:30:00");
  assert.equal(toPacificTime("2026-07-01T07:05:00.000Z"), "2026-07-01T00:05:00");
});

test("only ShipStation batch URLs are followed", () => {
  assert.deepEqual(parseResourceUrl("https://ssapi6.shipstation.com/shipments?batchId=123&includeShipmentItems=False"), { kind: "shipments", batchId: "123" });
  assert.deepEqual(parseResourceUrl("https://ssapi.shipstation.com/fulfillments?batchid=9"), { kind: "fulfillments", batchId: "9" });
  for (const bad of [
    "http://ssapi.shipstation.com/shipments?batchId=1", "https://ssapi.shipstation.com.evil.test/shipments?batchId=1",
    "https://evil.test/shipments?batchId=1", "https://a@ssapi.shipstation.com/shipments?batchId=1",
    "https://ssapi.shipstation.com:8443/shipments?batchId=1", "https://ssapi.shipstation.com/orders?batchId=1",
    "https://ssapi.shipstation.com/shipments", "https://ssapi.shipstation.com/shipments?batchId=1%262", "nonsense", null, {},
  ]) assert.equal(parseResourceUrl(bad), null, String(bad));
});

test("the webhook token depends on the secret and is compared exactly", () => {
  const token = webhookToken("s1");
  assert.match(token, /^[0-9a-f]{64}$/);
  assert.notEqual(token, webhookToken("s2"));
  assert.ok(secretsMatch(token, token));
  for (const bad of ["", null, undefined, token.slice(1), `${token}0`]) assert.ok(!secretsMatch(bad, token));
  assert.ok(!secretsMatch("", ""));
});

test("carriers get readable names, and a link typed by staff wins", () => {
  assert.equal(carrierName("stamps_com"), "USPS");
  assert.equal(carrierName("ups_walleted"), "UPS");
  assert.equal(carrierName("some_new_carrier"), "SOME NEW CARRIER");
  assert.equal(carrierName("other"), "");
  assert.match(trackingUrl({ carrier: "USPS", trackingNumber: "94 1" })!, /usps\.com.*94%201$/);
  assert.equal(trackingUrl({ trackingLink: "https://x.test", carrier: "USPS", trackingNumber: "1" }), "https://x.test");
  assert.equal(trackingUrl({ carrier: "OTHER", trackingNumber: "1" }), null);
  assert.equal(trackingUrl({}), null);
});

test("requests go to ShipStation only, and errors never show the credentials", async () => {
  const calls: any[] = [];
  globalThis.fetch = (async (url: any, init: any) => (calls.push({ url, init }), new Response("bad", { status: 429 }))) as any;
  await assert.rejects(shipStationRequest(config, "GET", "/orders/1"), (err: any) =>
    err instanceof ShipStationError && err.rateLimited && !/secret|a2V5/.test(err.message));
  assert.equal(calls[0].url, "https://ssapi.shipstation.com/orders/1");
  assert.equal(calls[0].init.redirect, "error");
  globalThis.fetch = (async () => { throw new TypeError("fetch failed"); }) as any;
  await assert.rejects(shipStationRequest(config, "GET", "/x"), /Could not reach ShipStation/);
});

test("lists are read page by page, up to the limit", async () => {
  const pages: string[] = [];
  globalThis.fetch = (async (url: any) => {
    pages.push(new URL(url).searchParams.get("page")!);
    return Response.json({ shipments: [{ orderId: pages.length }], pages: 9 });
  }) as any;
  assert.equal((await listShipments(config, "shipments", { batchId: "1" }, 3)).length, 3);
  assert.deepEqual(pages, ["1", "2", "3"]);
});

test("webhook registration never touches another site's webhooks", () => {
  const base = new URL("https://www.truesciencelab.com");
  const good = `https://www.truesciencelab.com/api/webhooks/shipstation?token=t`;
  const plan = planWebhooks([
    { WebHookID: 1, HookType: "SHIP_NOTIFY", StoreID: 5, Url: "https://other.example/api/webhooks/shipstation?token=t" },
    { WebHookID: 2, HookType: "SHIP_NOTIFY", StoreID: 77, Url: "https://www.truesciencelab.com.other.example/api/webhooks/shipstation?token=t" },
    { WebHookID: 3, HookType: "SHIP_NOTIFY", StoreID: 77, Url: good },
    { WebHookID: 4, HookType: "FULFILLMENT_SHIPPED", StoreID: 77, Url: good.replace("=t", "=old") },
    { WebHookID: 5, HookType: "SHIP_NOTIFY" },
  ], base, "t", 77);
  assert.deepEqual(plan.keep, ["SHIP_NOTIFY"]);
  assert.deepEqual(plan.add, ["FULFILLMENT_SHIPPED"]);
  assert.deepEqual(plan.remove.map((h) => h.WebHookID), [4]);
  assert.equal(plan.foreign, 3);
  assert.throws(() => planWebhooks([], new URL("http://www.truesciencelab.com"), "t", 77), /--base-url must be/);
  assert.throws(() => planWebhooks([], new URL("https://other.example"), "t", 77), /--base-url must be/);
});
