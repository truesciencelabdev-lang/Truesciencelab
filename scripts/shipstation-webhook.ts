/**
 * Registers this site's "order shipped" webhook in ShipStation. Shows what it would do by default.
 *
 *   npx tsx scripts/shipstation-webhook.ts --base-url https://www.truesciencelab.com --store-id 123
 *   npx tsx scripts/shipstation-webhook.ts --base-url https://www.truesciencelab.com --store-id 123 --apply
 *
 * The account is shared: webhooks that don't point at exactly this site's address are never touched.
 */
import { config as loadEnv } from "dotenv";
import { shipStationRequest } from "../lib/shipstation/client";
import { getShipStationConfig, SHIPSTATION_SOURCE, WEBHOOK_PATH, webhookToken } from "../lib/shipstation/config";
import { planWebhooks, type RemoteWebhook } from "../lib/shipstation/webhookPlan";

loadEnv({ path: [".env.local", ".env"], quiet: true });

const option = (name: string) => {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
};

async function main() {
  const config = getShipStationConfig();
  if (!config) throw new Error("Set SHIPSTATION_API_KEY, SHIPSTATION_API_SECRET and SHIPSTATION_STORE_ID first.");
  const base = new URL(option("--base-url") ?? "");
  const storeId = Number(option("--store-id"));
  if (storeId !== config.storeId) throw new Error("--store-id must be the same as SHIPSTATION_STORE_ID.");

  // The number alone says nothing. The name shows whether orders would land in another site's store.
  const store = await shipStationRequest<{ storeName?: string }>(config, "GET", `/stores/${storeId}`);
  console.log(`Store ${storeId} is called "${store?.storeName ?? "(no name)"}". Stop here if that isn't this site's store.`);

  const { webhooks } = await shipStationRequest<{ webhooks: RemoteWebhook[] }>(config, "GET", "/webhooks");
  const plan = planWebhooks(webhooks ?? [], base, webhookToken(config.apiSecret), storeId);
  const apply = process.argv.includes("--apply");

  console.log(`${webhooks?.length ?? 0} webhooks in the account, ${plan.foreign} belong to other sites and are left alone.`);
  for (const event of plan.keep) console.log(`OK       ${event} is already registered`);
  for (const event of plan.add) console.log(`${apply ? "ADD     " : "WOULD ADD"} ${event} -> ${base.origin}${WEBHOOK_PATH}?token=(hidden)`);
  for (const hook of plan.remove) console.log(`${apply ? "REMOVE  " : "WOULD REMOVE"} our outdated webhook ${hook.WebHookID}`);
  if (!apply) return console.log("\nNothing was changed. Add --apply to do it.");

  // New ones first, so there is never a moment without a working webhook.
  for (const event of plan.add) {
    await shipStationRequest(config, "POST", "/webhooks/subscribe", {
      target_url: plan.targetUrl, event, store_id: storeId, friendly_name: `${SHIPSTATION_SOURCE} ${event}`,
    });
  }
  for (const hook of plan.remove) await shipStationRequest(config, "DELETE", `/webhooks/${hook.WebHookID}`);
  console.log("\nDone.");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
