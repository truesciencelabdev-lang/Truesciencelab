import { SHIPSTATION_API_URL, type ShipStationConfig } from "./config";

export class ShipStationError extends Error {
  constructor(message: string, readonly status: number | null) {
    super(message);
    this.name = "ShipStationError";
  }
  /** The shared account is over its 40 requests a minute. Not the order's fault. */
  get rateLimited() {
    return this.status === 429;
  }
}

export type RemoteOrder = {
  orderId: number;
  orderKey: string;
  orderStatus: string;
  advancedOptions?: { storeId?: number | null } | null;
  [key: string]: unknown;
};

export type RemoteShipment = {
  orderId: number;
  /** Shipments carry it, fulfillments (orders marked shipped by hand) don't. */
  orderKey?: string | null;
  trackingNumber?: string | null;
  carrierCode?: string | null;
  createDate?: string | null;
  voided?: boolean | null;
  voidDate?: string | null;
  isReturnLabel?: boolean | null;
};

const TIMEOUT_MS = 15_000;

/** One ShipStation V1 request. Error messages never contain the credentials. */
export async function shipStationRequest<T>(
  config: ShipStationConfig,
  method: "GET" | "POST" | "DELETE",
  path: string,
  body?: unknown
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${SHIPSTATION_API_URL}${path}`, {
      method,
      headers: {
        Authorization: `Basic ${Buffer.from(`${config.apiKey}:${config.apiSecret}`).toString("base64")}`,
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      // The credentials must never follow a redirect to another host.
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    throw new ShipStationError(`Could not reach ShipStation (${err instanceof Error ? err.name : "network error"}).`, null);
  }
  const text = await res.text();
  if (!res.ok) {
    throw new ShipStationError(`ShipStation answered ${res.status}: ${text.slice(0, 300) || "no details"}`, res.status);
  }
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ShipStationError("ShipStation sent an answer that isn't valid JSON.", res.status);
  }
}

/** Reads one of the two "it shipped" lists, page by page. */
export async function listShipments(
  config: ShipStationConfig,
  kind: "shipments" | "fulfillments",
  query: Record<string, string>,
  maxPages = 5
): Promise<RemoteShipment[]> {
  const found: RemoteShipment[] = [];
  for (let page = 1; page <= maxPages; page++) {
    const params = new URLSearchParams({ ...query, page: String(page) });
    const result = await shipStationRequest<{ pages?: number } & Record<string, unknown>>(config, "GET", `/${kind}?${params}`);
    const rows = result?.[kind];
    if (Array.isArray(rows)) found.push(...(rows as RemoteShipment[]));
    if (page >= (Number(result?.pages) || 1)) break;
  }
  return found;
}
