import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { secretsMatch } from "@/lib/shipstation/config";
import { runShipStationSync } from "@/lib/shipstation/sync";

export const dynamic = "force-dynamic";

/** Run every 30 minutes by the host's scheduler, with `Authorization: Bearer $CRON_SECRET`. */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || !secretsMatch(req.headers.get("authorization"), `Bearer ${secret}`)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json(await runShipStationSync(await getPayload({ config })));
  } catch (err) {
    console.error("ShipStation sync failed:", err);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}
