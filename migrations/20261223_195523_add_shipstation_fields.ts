import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_orders_shipstation_sync_status" AS ENUM('pending', 'synced', 'failed', 'manual', 'skipped', 'cancelled');
  ALTER TABLE "orders" ADD COLUMN "carrier" varchar;
  ALTER TABLE "orders" ADD COLUMN "tracking_number" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipped_at" timestamp(3) with time zone;
  ALTER TABLE "orders" ADD COLUMN "shipped_email_sent_at" timestamp(3) with time zone;
  ALTER TABLE "orders" ADD COLUMN "shipstation_sync_status" "enum_orders_shipstation_sync_status";
  ALTER TABLE "orders" ADD COLUMN "shipstation_sync_error" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipstation_retry" boolean;
  ALTER TABLE "orders" ADD COLUMN "shipstation_order_id" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipstation_synced_at" timestamp(3) with time zone;
  ALTER TABLE "orders" ADD COLUMN "shipstation_sync_attempts" numeric;
  ALTER TABLE "orders" ADD COLUMN "shipstation_claimed_at" timestamp(3) with time zone;
  CREATE INDEX "orders_shipstation_sync_status_idx" ON "orders" USING btree ("shipstation_sync_status");
  CREATE INDEX "orders_shipstation_order_id_idx" ON "orders" USING btree ("shipstation_order_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "orders_shipstation_sync_status_idx";
  DROP INDEX "orders_shipstation_order_id_idx";
  ALTER TABLE "orders" DROP COLUMN "carrier";
  ALTER TABLE "orders" DROP COLUMN "tracking_number";
  ALTER TABLE "orders" DROP COLUMN "shipped_at";
  ALTER TABLE "orders" DROP COLUMN "shipped_email_sent_at";
  ALTER TABLE "orders" DROP COLUMN "shipstation_sync_status";
  ALTER TABLE "orders" DROP COLUMN "shipstation_sync_error";
  ALTER TABLE "orders" DROP COLUMN "shipstation_retry";
  ALTER TABLE "orders" DROP COLUMN "shipstation_order_id";
  ALTER TABLE "orders" DROP COLUMN "shipstation_synced_at";
  ALTER TABLE "orders" DROP COLUMN "shipstation_sync_attempts";
  ALTER TABLE "orders" DROP COLUMN "shipstation_claimed_at";
  DROP TYPE "public"."enum_orders_shipstation_sync_status";`)
}
