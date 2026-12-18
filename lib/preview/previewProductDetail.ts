import { MASTER_PRODUCTS, type MasterCatalogProduct } from "@/lib/masterCatalogData";
import type { ShopProduct } from "@/lib/types/shop";

/**
 * Product detail records for design-preview mode only.
 *
 * WHY THIS EXISTS
 * ---------------
 * `app/product/[slug]/page.tsx` looks every product up through Payload. With no
 * backend configured the route cannot even be imported, so the detail design
 * could not be worked on at all. This module answers the same lookup from
 * `lib/masterCatalogData.ts`, which already ships in this repository.
 *
 * CONTENT INTEGRITY — WHAT IS DELIBERATELY ABSENT
 * -----------------------------------------------
 * Only fields that exist in the local catalogue are populated. Nothing is
 * fabricated. In particular these are left unset, on purpose:
 *
 *   - `coaPurity`, `coaBatchNumber`, `coaFile` — certificate facts. `ProductClient`
 *     already renders nothing when they are null, and `toShopCardProduct` maps a
 *     missing `coaPurity` to `purity: null`, i.e. "no value means no claim". A
 *     purity figure must come from a real certificate, never from this file.
 *   - `faqs` — `ProductClient` falls back to the generic `PRODUCT_TEN_FAQS`
 *     already in the repository.
 *   - `productDetailsDescription`, `researchFocusDescription`,
 *     `qualityPurityDescription`, `complianceNoticeDescription` — `ProductClient`
 *     supplies its own generic copy for each when these are absent. Writing
 *     product-specific scientific or quality text here would be fabrication.
 *   - `averageRating`, `reviewCount` — no reviews exist locally.
 *   - `images` — `getProductPrimaryImageUrl` resolves artwork from the product
 *     name and slug through the existing `resolveProductImageUrl` rules.
 *
 * `stock` is required by the `ShopProduct` type, so it is set to 0, meaning "no
 * local inventory data" rather than a counted figure. Nothing in `ProductClient`
 * reads it; it reaches only the `availability` line of the JSON-LD on a page
 * that is noindexed in development. No availability is asserted in the UI.
 *
 * This is temporary scaffolding. It is read ONLY when `IS_DESIGN_PREVIEW` is
 * true, and it is NOT a future source of truth: when the independent True Science Lab
 * database is created later, products will be imported there through a
 * controlled migration and this module retired.
 */

/** Stable pseudo-id for a category, derived from its name. Local preview only. */
function categoryId(name: string): string {
  return `preview-category-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`;
}

/** Re-shapes one local catalogue record into the `ShopProduct` the route expects. */
function toPreviewShopProduct(product: MasterCatalogProduct): ShopProduct {
  const hasVariants = (product.variants?.length ?? 0) > 0;

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.basePrice,
    // No local inventory data — see the note above. Not rendered by ProductClient.
    stock: 0,
    status: "active",
    isVisible: true,
    isBestSeller: product.featured ?? false,
    // Populated object form, because `toShopCardProduct` reads `category.name`.
    categories: [{ id: categoryId(product.category), name: product.category }],
    hasVariants,
    variants: hasVariants
      ? product.variants.map((variant) => ({
          sku: variant.sku,
          price: variant.price,
          salePrice: null,
          // Same reasoning as the product-level `stock` above.
          stock: 0,
          // `toShopCardProduct` builds the dosage selector from options[].value.
          options: [{ key: "Dosage", value: variant.strength }],
        }))
      : [],
    // Everything below is intentionally omitted: coaPurity, coaBatchNumber,
    // coaFile, faqs, images, seoTitle, seoDescription, averageRating,
    // reviewCount and the four dossier section fields. See the note above.
  };
}

/**
 * The local catalogue keyed by slug. Built once at module load.
 */
const PREVIEW_PRODUCTS_BY_SLUG: Map<string, MasterCatalogProduct> = new Map(
  MASTER_PRODUCTS.map((product) => [product.slug, product])
);

/**
 * Looks up one product by its canonical slug.
 *
 * Returns null when the slug is not in the local catalogue, so the caller
 * renders its normal not-found state. A near-miss is never substituted — an
 * unrelated product must not be shown for a slug that does not exist.
 */
export function getPreviewProductBySlug(slug: string): ShopProduct | null {
  const match = PREVIEW_PRODUCTS_BY_SLUG.get(slug);
  return match ? toPreviewShopProduct(match) : null;
}

/**
 * Other products in the same category, for the "related products" rail.
 * Excludes the product itself. Returns an empty array when the slug is unknown.
 */
export function getPreviewRelatedProducts(slug: string, limit = 8): ShopProduct[] {
  const current = PREVIEW_PRODUCTS_BY_SLUG.get(slug);
  if (!current) return [];
  return MASTER_PRODUCTS.filter(
    (product) => product.category === current.category && product.slug !== current.slug
  )
    .slice(0, limit)
    .map(toPreviewShopProduct);
}
