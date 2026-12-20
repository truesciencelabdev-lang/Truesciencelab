import type { Metadata } from "next";
// Payload is NOT imported statically here. `payload.config.ts` throws at module
// scope when PAYLOAD_SECRET is unset, and a static import would crash this
// route's module graph before the try/catch below could run — which is exactly
// why /shop returned 500. It is loaded with `await import()` inside the
// try/catch instead. Behaviour with a configured backend is unchanged.
import { IS_DESIGN_PREVIEW, noteDesignPreview } from "@/lib/preview/designPreview";
import {
  PREVIEW_SHOP_PRODUCTS,
  PREVIEW_SHOP_CATEGORIES,
} from "@/lib/preview/previewShopProducts";
import ShopClient from "@/components/shop/ShopClient";
import { toShopCardProducts } from "@/lib/shopCardProduct";
import type { ShopProduct } from "@/lib/types/shop";
import { siteUrl } from "@/lib/siteUrl";

export const dynamic = "force-dynamic";

const TITLE = "Research Peptides Catalog | ≥99% HPLC Verified | True Science Lab";
const DESCRIPTION =
  "Browse True Science Lab's full catalog of research-grade peptides — GLP-1, recovery, longevity, and metabolic analogs. Every batch is HPLC tested with a Certificate of Analysis.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/shop` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/shop`,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/placeholder-wide.svg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function ShopPage() {
  let products: ShopProduct[] = [];
  let categoryNames: string[] = [];
  // Distinguishes "the catalog is empty" from "we could not read the catalog". The shop used
  // to render the 98-entry static master catalog in both cases, advertising products that do
  // not exist in the database.
  let loadError = false;

  // Development with no PAYLOAD_SECRET: serve the static master catalog so the
  // grid, cards, filters and sorting are all designable, and skip the Payload
  // import entirely so the config module is never evaluated and no connection
  // is attempted. `loadError` stays false — this is a deliberate preview
  // catalog, not a failed read, so the error panel must not show.
  if (IS_DESIGN_PREVIEW) {
    noteDesignPreview("app/shop/page.tsx");
    return (
      <ShopClient
        products={PREVIEW_SHOP_PRODUCTS}
        categories={PREVIEW_SHOP_CATEGORIES}
        loadError={false}
      />
    );
  }

  try {
    const { getPayload } = await import("payload");
    const { default: config } = await import("@payload-config");
    const payload = await getPayload({ config });
    const [productsResult, categoriesResult] = await Promise.all([
      payload.find({
        collection: "products",
        where: { and: [{ status: { equals: "active" } }, { isVisible: { equals: true } }] },
        depth: 2,
        limit: 100,
      }),
      payload.find({
        collection: "categories",
        where: { isVisible: { equals: true } },
        sort: "sortOrder",
        limit: 50,
      }),
    ]);
    products = (productsResult.docs ?? []) as unknown as ShopProduct[];
    categoryNames = (categoriesResult.docs ?? []).map((c) => c.name as string).filter(Boolean);
  } catch (err) {
    console.error("Failed to load shop data from Payload:", err);
    loadError = true;
  }

  const cardProducts = toShopCardProducts(products);

  return <ShopClient products={cardProducts} categories={categoryNames} loadError={loadError} />;
}
