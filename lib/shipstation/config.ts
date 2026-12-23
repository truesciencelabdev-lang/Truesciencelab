import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Everything that is specific to this site in the ShipStation integration.
 *
 * The ShipStation account is shared with other websites. The order key prefix is what separates our
 * orders from theirs, so it must stay unique in the account and must never change once orders exist.
 */
export const ORDER_KEY_PREFIX = "tsl-";
export const SHIPSTATION_SOURCE = "True Science Lab";
export const SHIPSTATION_API_URL = "https://ssapi.shipstation.com";
/** The only address our webhook may have. The registration script refuses any other. */
export const LIVE_HOST = "www.truesciencelab.com";
export const WEBHOOK_PATH = "/api/webhooks/shipstation";
export const ADMIN_ORDERS_PATH = "/pb-console/collections/orders";
/** After this many failed tries an order waits for staff instead of being retried. */
export const MAX_SYNC_ATTEMPTS = 6;

export type ShipStationConfig = { apiKey: string; apiSecret: string; storeId: number };

/** Null until all three settings exist, which keeps the whole integration switched off. */
export function getShipStationConfig(env: Record<string, string | undefined> = process.env): ShipStationConfig | null {
  const apiKey = env.SHIPSTATION_API_KEY?.trim();
  const apiSecret = env.SHIPSTATION_API_SECRET?.trim();
  const storeId = Number(env.SHIPSTATION_STORE_ID?.trim());
  if (!apiKey || !apiSecret || !Number.isSafeInteger(storeId) || storeId < 1) return null;
  return { apiKey, apiSecret, storeId };
}

/**
 * ShipStation doesn't sign its webhooks, so the URL we register carries this token instead. It is
 * derived from the API secret: replacing the ShipStation keys means registering the webhook again.
 */
export const webhookToken = (apiSecret: string): string =>
  createHmac("sha256", apiSecret).update(`${ORDER_KEY_PREFIX}shipstation-webhook`).digest("hex");

/** Constant-time string comparison. */
export function secretsMatch(given: string | null | undefined, expected: string): boolean {
  if (!given || !expected) return false;
  const a = createHmac("sha256", "compare").update(given).digest();
  const b = createHmac("sha256", "compare").update(expected).digest();
  return timingSafeEqual(a, b);
}
