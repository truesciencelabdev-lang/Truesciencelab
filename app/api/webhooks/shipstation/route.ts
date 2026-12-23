import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { getShipStationConfig, secretsMatch, webhookToken } from "@/lib/shipstation/config";
import { handleShipNotification } from "@/lib/shipstation/sync";

export const dynamic = "force-dynamic";

/**
 * ShipStation calls this when an order ships. The message only says where to look, so the details are
 * read from ShipStation itself. If this fails, the shipstation-sync cron job picks the shipment up.
 */
export async function POST(req: NextRequest) {
  const shipStation = getShipStationConfig();
  if (!shipStation) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  if (!secretsMatch(req.nextUrl.searchParams.get("token"), webhookToken(shipStation.apiSecret))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (body?.resource_type !== "SHIP_NOTIFY" && body?.resource_type !== "FULFILLMENT_SHIPPED") {
    return NextResponse.json({ ignored: true });
  }

  try {
    const payload = await getPayload({ config });
    const handled = await handleShipNotification(payload, shipStation, body.resource_url);
    if (!handled) console.warn("ShipStation webhook: resource_url was not in the expected form, ignored.");
    return NextResponse.json({ received: true, handled });
  } catch (err) {
    console.error("ShipStation webhook failed:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
