import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payout_requests" ALTER COLUMN "payout_method" SET DATA TYPE text;
  DROP TYPE "public"."enum_payout_requests_payout_method";
  CREATE TYPE "public"."enum_payout_requests_payout_method" AS ENUM('paypal', 'bank_transfer', 'crypto');
  ALTER TABLE "payout_requests" ALTER COLUMN "payout_method" SET DATA TYPE "public"."enum_payout_requests_payout_method" USING "payout_method"::"public"."enum_payout_requests_payout_method";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payout_requests" ALTER COLUMN "payout_method" SET DATA TYPE text;
  DROP TYPE "public"."enum_payout_requests_payout_method";
  CREATE TYPE "public"."enum_payout_requests_payout_method" AS ENUM('zelle', 'cashapp', 'applepay');
  ALTER TABLE "payout_requests" ALTER COLUMN "payout_method" SET DATA TYPE "public"."enum_payout_requests_payout_method" USING "payout_method"::"public"."enum_payout_requests_payout_method";`)
}
