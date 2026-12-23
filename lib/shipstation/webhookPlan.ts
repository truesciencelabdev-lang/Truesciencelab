import { LIVE_HOST, WEBHOOK_PATH } from "./config";

export type RemoteWebhook = { WebHookID: number; Url?: string; HookType?: string; StoreID?: number | null; Active?: boolean };

export const WEBHOOK_EVENTS = ["SHIP_NOTIFY", "FULFILLMENT_SHIPPED"] as const;

/** Compares the account's webhooks with the ones this site needs. Never proposes touching another site's. */
export function planWebhooks(existing: RemoteWebhook[], base: URL, token: string, storeId: number) {
  // Typing another site's address here would remove that site's webhook from the shared account.
  if (base.origin !== `https://${LIVE_HOST}`) throw new Error(`--base-url must be https://${LIVE_HOST}`);
  const targetUrl = `${base.origin}${WEBHOOK_PATH}?token=${token}`;
  const isOurs = (hook: RemoteWebhook) => {
    try {
      const url = new URL(hook.Url ?? "");
      return url.origin === base.origin && url.pathname === WEBHOOK_PATH;
    } catch {
      return false;
    }
  };
  const ours = existing.filter(isOurs);
  const good = WEBHOOK_EVENTS.map((event) =>
    ours.find((h) => h.HookType === event && h.Url === targetUrl && h.StoreID === storeId && h.Active !== false)
  );
  return {
    targetUrl,
    keep: WEBHOOK_EVENTS.filter((_, i) => good[i]),
    add: WEBHOOK_EVENTS.filter((_, i) => !good[i]),
    remove: ours.filter((hook) => !good.includes(hook)),
    foreign: existing.length - ours.length,
  };
}
