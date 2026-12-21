import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_blog_posts_category" ADD VALUE 'Analytical Verification';
  ALTER TYPE "public"."enum_blog_posts_category" ADD VALUE 'Lab Protocols';
  ALTER TYPE "public"."enum_blog_posts_category" ADD VALUE 'Pathway Research';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "blog_posts" ALTER COLUMN "category" SET DATA TYPE text;
  DROP TYPE "public"."enum_blog_posts_category";
  CREATE TYPE "public"."enum_blog_posts_category" AS ENUM('Metabolic research', 'Recovery protocols', 'Growth research', 'Muscle studies', 'Regulatory', 'Endocrine Research');
  ALTER TABLE "blog_posts" ALTER COLUMN "category" SET DATA TYPE "public"."enum_blog_posts_category" USING "category"::"public"."enum_blog_posts_category";`)
}
