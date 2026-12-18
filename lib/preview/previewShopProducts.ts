import { MASTER_PRODUCTS, MASTER_CATEGORIES } from "@/lib/masterCatalogData";
import type { ShopMockProduct } from "@/lib/shopCardProduct";

/**
 * Shop catalog for design-preview mode only.
 *
 * WHY THIS IS NEEDED AT ALL
 * -------------------------
 * `app/shop/page.tsx` deliberately has NO static fallback. Its own comment
 * explains why: the shop used to render the 98-entry master catalog whenever a
 * query failed, which advertised products that did not exist in the database.
 * So on a failed read it sets `loadError` and `ShopClient` shows an explicit
 * error state instead of a catalog.
 *
 * That is the right production behaviour and is left exactly as it is. But it
 * means that simply letting the preview branch fall into the catch would render
 * the error panel — no grid, no cards, no filters, nothing to design against.
 * Preview mode therefore supplies a catalog explicitly, and only ever when
 * `IS_DESIGN_PREVIEW` is true.
 *
 * WHERE THE CONTENT COMES FROM
 * ----------------------------
 * Every value is read from `lib/masterCatalogData.ts`, which is already in this
 * repository. Nothing here is invented: no new price, purity figure, dosage,
 * certificate, COA, stock level, availability or scientific claim is
 * introduced. This module only re-shapes existing static records into the
 * `ShopMockProduct` form `ShopClient` expects.
 *
 * Two fields are not carried over, because nothing on the shop grid reads them
 * and supplying them would mean asserting facts this file has no source for:
 *
 *   - `variants` is empty and `hasVariants` is false. Variant SKUs, per-variant
 *     prices and per-variant imagery belong to the database. Neither
 *     `ShopClient` nor `ShopProductCard` reads either field, so the grid is
 *     unaffected.
 *   - `stock` never appears, because `CardVariant` only exists inside
 *     `variants`, which is empty. No inventory number is implied anywhere.
 *
 * `type` is the one derived value: the master category name with the trailing
 * "Research Compounds" removed, used as the small label on a card. It restates
 * the category this product is already filed under rather than adding a claim.
 *
 * This is temporary scaffolding for the redesign. Once the True Science Lab database is
 * configured, `IS_DESIGN_PREVIEW` turns itself off, this module stops being
 * imported, and it can be deleted.
 */

/** Category filter list. Mirrors `MASTER_CATEGORIES` verbatim. */
export const PREVIEW_SHOP_CATEGORIES: string[] = [...MASTER_CATEGORIES];

/** The master catalog re-shaped for `ShopClient`. Values are copied, not authored. */
export const PREVIEW_SHOP_PRODUCTS: ShopMockProduct[] = MASTER_PRODUCTS.map((product) => ({
  id: product.id,
  name: product.name,
  slug: product.slug,
  description: product.description,
  dosageOptions: product.dosageOptions,
  // No variant data outside the database — see the note above.
  hasVariants: false,
  variants: [],
  purity: product.purity,
  // Derived label, not a new claim: the category minus its "Research Compounds" suffix.
  type: product.category.replace(/\s*Research Compounds$/i, "").trim(),
  price: product.basePrice,
  image: product.image,
  featured: product.featured ?? false,
  category: product.category,
}));
