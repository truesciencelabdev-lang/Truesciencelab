import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "blog_posts_structured_sections_subsections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"content" varchar NOT NULL
  );
  
  CREATE TABLE "blog_posts_structured_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"content" varchar
  );
  
  CREATE TABLE "blog_posts_limitations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  ALTER TABLE "blog_posts" ADD COLUMN "short_answer" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "intro_scope" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "conclusion" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "ruo_statement" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "next_read_title" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "next_read_slug" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "next_read_read_time" varchar;
  ALTER TABLE "blog_posts_structured_sections_subsections" ADD CONSTRAINT "blog_posts_structured_sections_subsections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts_structured_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_structured_sections" ADD CONSTRAINT "blog_posts_structured_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts_limitations" ADD CONSTRAINT "blog_posts_limitations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "blog_posts_structured_sections_subsections_order_idx" ON "blog_posts_structured_sections_subsections" USING btree ("_order");
  CREATE INDEX "blog_posts_structured_sections_subsections_parent_id_idx" ON "blog_posts_structured_sections_subsections" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_structured_sections_order_idx" ON "blog_posts_structured_sections" USING btree ("_order");
  CREATE INDEX "blog_posts_structured_sections_parent_id_idx" ON "blog_posts_structured_sections" USING btree ("_parent_id");
  CREATE INDEX "blog_posts_limitations_order_idx" ON "blog_posts_limitations" USING btree ("_order");
  CREATE INDEX "blog_posts_limitations_parent_id_idx" ON "blog_posts_limitations" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "blog_posts_structured_sections_subsections" CASCADE;
  DROP TABLE "blog_posts_structured_sections" CASCADE;
  DROP TABLE "blog_posts_limitations" CASCADE;
  ALTER TABLE "blog_posts" DROP COLUMN "short_answer";
  ALTER TABLE "blog_posts" DROP COLUMN "intro_scope";
  ALTER TABLE "blog_posts" DROP COLUMN "conclusion";
  ALTER TABLE "blog_posts" DROP COLUMN "ruo_statement";
  ALTER TABLE "blog_posts" DROP COLUMN "next_read_title";
  ALTER TABLE "blog_posts" DROP COLUMN "next_read_slug";
  ALTER TABLE "blog_posts" DROP COLUMN "next_read_read_time";`)
}
