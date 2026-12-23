/**
 * Adds the December 2026 catalogue: one product per compound, one variant per size and pack
 * (1 vial, 5-Kit, 10-Kit). Safe to re-run: products are matched by slug and images by filename.
 *
 *   npx tsx --env-file=.env.local scripts/tsl-catalog/import.ts <folder of source PNGs> [--write] [--only slug]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { PRODUCTS, ruoNotice } from "./content.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

async function main() {
  const args = process.argv.slice(2);
  const imageDir = args[0];
  const write = args.includes("--write");
  const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;

  const prices = fs
    .readFileSync(path.join(here, "prices.txt"), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((l) => {
      const [full, one, k5, k10] = l.split(/\s+/);
      const m = full.match(/^(.*)-(\d+)(mg|ml)$/)!;
      const num = (x: string) => (x === "-" ? null : Number(x));
      return { key: m[1], full, size: `${m[2]}${m[3]}`, one: num(one), k5: num(k5), k10: num(k10) };
    });

  const keys = new Set((PRODUCTS as any[]).map((p) => p[0]));
  const orphan = prices.filter((r) => !keys.has(r.key));
  if (orphan.length) throw new Error(`No content for: ${orphan.map((r) => r.full).join(", ")}`);
  for (const r of prices) {
    const file = path.join(imageDir, `TSL-${r.full}-product-wide-FINAL-3840x2560.png`);
    if (!fs.existsSync(file)) throw new Error(`Missing image ${file}`);
  }

  const plan = (PRODUCTS as any[]).map((p, order) => {
    const [key, slug, name, category, meta, about, research, q1, q2] = p;
    const rows = prices.filter((r) => r.key === key).sort((a, b) => parseInt(a.size) - parseInt(b.size));
    if (!rows.length) throw new Error(`No price rows for ${key}`);
    const variants = rows.flatMap((r) => {
      // A size with no retail price is kept at 0: the storefront shows "Contact us for price"
      // and checkout refuses it.
      const packs: Array<[string, number]> = [["1 Vial", r.one ?? 0]];
      if (r.k5 !== null) packs.push(["5-Kit", r.k5]);
      if (r.k10 !== null) packs.push(["10-Kit", r.k10]);
      return packs.map(([pack, price]) => ({
        sku: `TSL-${r.full}-${pack === "1 Vial" ? "1V" : pack.replace("-Kit", "K")}`.toUpperCase(),
        isKit: pack !== "1 Vial",
        price,
        stock: 1000,
        options: [{ key: "Size", value: r.size }, { key: "Pack", value: pack }],
        row: r,
      }));
    });
    return { order, key, slug, name, category, meta, about, research, faqs: [q1, q2], rows, variants };
  });

  const dupes = plan.map((p) => p.slug).filter((s, i, a) => a.indexOf(s) !== i);
  if (dupes.length) throw new Error(`Duplicate slugs: ${dupes}`);
  const longMeta = plan.filter((p) => p.meta.length > 165);
  console.log(`products ${plan.length}, sizes ${prices.length}, variants ${plan.reduce((n, p) => n + p.variants.length, 0)}, long metas ${longMeta.length}`);

  const { getPayload } = await import("payload");
  const { default: config } = await import("../../payload.config");
  const payload = await getPayload({ config });

  const pnpm = path.join(root, "node_modules/.pnpm");
  const sharpDir = fs.readdirSync(pnpm).find((d) => d.startsWith("sharp@"))!;
  const sharp = createRequire(path.join(pnpm, sharpDir, "node_modules/sharp/package.json"))("sharp");

  const categoryIds = new Map<string, number>();
  const categoryOrder = ["GLPs", "Growth Hormone Secretagogues", "Recovery", "Antioxidants", "Others"];
  for (const [i, name] of categoryOrder.entries()) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const found = await payload.find({ collection: "categories", where: { slug: { equals: slug } }, limit: 1 });
    if (found.docs[0]) categoryIds.set(name, found.docs[0].id as number);
    else if (write) {
      const c = await payload.create({ collection: "categories", data: { name, slug, isVisible: true, sortOrder: i + 1 } as any });
      categoryIds.set(name, c.id as number);
    }
  }

  async function upload(r: (typeof prices)[number], name: string): Promise<number> {
    const filename = `tsl-${r.full}-studio.webp`;
    // A replacement photo (-studio-v2) wins over the original, so a re-run does not bring the old one back.
    for (const name of [`tsl-${r.full}-studio-v2.webp`, filename]) {
      const found = await payload.find({ collection: "media", where: { filename: { equals: name } }, limit: 1 });
      if (found.docs[0]) return found.docs[0].id as number;
    }
    const data: Buffer = await sharp(path.join(imageDir, `TSL-${r.full}-product-wide-FINAL-3840x2560.png`))
      .resize({ width: 1600 })
      .webp({ quality: 84 })
      .toBuffer();
    const size = r.size.replace(/(\d+)(mg|ml)/, "$1 $2");
    const doc = await payload.create({
      collection: "media",
      data: { alt: `True Science Lab ${name} ${size} vial with TSL Research label, for laboratory research use only` } as any,
      file: { data, mimetype: "image/webp", name: filename, size: data.length },
    });
    return doc.id as number;
  }

  let created = 0;
  let updated = 0;
  for (const p of plan) {
    if (only && p.slug !== only) continue;
    if (!write) continue;

    const imageBySize = new Map<string, number>();
    for (const r of p.rows) imageBySize.set(r.size, await upload(r, p.name));

    const sizes = p.rows.map((r) => r.size.replace(/(\d+)(mg|ml)/, "$1 $2")).join(", ");
    const singles = p.rows.filter((r) => r.one !== null);
    const priceAnswer = singles.length
      ? singles
          .map((r) => {
            const kits = [r.k5 !== null ? `5-kit $${r.k5.toFixed(2)}` : "", r.k10 !== null ? `10-kit $${r.k10.toFixed(2)}` : ""].filter(Boolean);
            return `${r.size.replace(/(\d+)(mg|ml)/, "$1 $2")}: 1 vial $${r.one!.toFixed(2)}${kits.length ? `, ${kits.join(", ")}` : ""}`;
          })
          .join(". ") + "."
      : "Pricing is given on request. Use the contact page with the size and quantity you need.";

    const isPeptideName = !["mk677", "nadplus", "bac-water", "5-amino-1mq", "aicar", "b-12"].includes(p.key);
    const noun = p.key === "bac-water" ? "Laboratory Diluent" : isPeptideName ? "Research Peptide" : "Research Compound";
    const seoTitle = `${p.name} ${noun}${singles.length ? " | Vials & Kits" : ""} | True Science Lab`;

    const data: any = {
      name: p.name,
      slug: p.slug,
      description: p.about,
      price: p.variants[0].price,
      stock: 1000,
      hasVariants: true,
      variants: p.variants.map(({ row, ...v }) => ({ ...v, images: [{ image: imageBySize.get(row.size) }] })),
      images: p.rows.map((r) => ({ image: imageBySize.get(r.size) })),
      categories: [categoryIds.get(p.category)],
      seoTitle,
      seoDescription: p.meta,
      productDetailsTitle: `About ${p.name}`,
      productDetailsDescription: `${p.about}\n\nSupplied as ${p.key === "bac-water" ? "a sterile liquid" : "a lyophilised powder"} in a sealed glass vial. Sizes: ${sizes}.`,
      researchFocusTitle: "How it is used in research",
      researchFocusDescription: `${p.research}\n\n${ruoNotice(p.name)}`,
      qualityPurityDescription: "",
      complianceNoticeDescription: `${p.name} is sold for laboratory and in-vitro research only. It is not a drug, food or cosmetic, has not been evaluated by the FDA, and is not for human or animal use.`,
      faqs: [
        ...p.faqs.map(([question, answer]: string[]) => ({ question, answer })),
        { question: `How much does ${p.name} cost?`, answer: priceAnswer },
        {
          question: `How should ${p.name} be stored?`,
          answer:
            p.key === "bac-water"
              ? "Keep sealed vials at room temperature, away from direct light. Note the date a vial is first entered and follow your laboratory's discard schedule."
              : "Keep the sealed vial frozen at -20°C, away from light and moisture. After reconstitution, refrigerate at 2 to 8°C and avoid repeated freezing and thawing.",
        },
      ],
      status: "active",
      isVisible: true,
    };

    // The one product already in the shop ("BPC-157 5mg") is updated in place, so existing
    // orders, carts and wishlists keep pointing at the same record.
    const slugs = p.slug === "bpc-157" ? ["bpc-157", "bpc-157-5mg"] : [p.slug];
    const existing = await payload.find({ collection: "products", where: { slug: { in: slugs } }, limit: 1 });
    if (existing.docs[0]) {
      await payload.update({ collection: "products", id: existing.docs[0].id, data });
      updated++;
    } else {
      await payload.create({ collection: "products", data });
      created++;
    }
    console.log(`${existing.docs[0] ? "updated" : "created"} ${p.slug} (${p.variants.length} options)`);
  }
  console.log(write ? `done: created ${created}, updated ${updated}` : "dry run: nothing written");
  process.exit(0);
}

main().catch((err) => {
  console.error(err?.message ?? err, err?.data ? JSON.stringify(err.data).slice(0, 800) : "");
  process.exit(1);
});
