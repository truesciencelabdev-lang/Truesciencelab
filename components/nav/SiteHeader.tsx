import { unstable_cache } from "next/cache";
// Nothing that reaches `payload.config.ts` or `lib/auth/authOptions.ts` is
// imported statically here. Both throw at module scope when their secret is
// unset, and this component renders inside the ROOT LAYOUT — so a static import
// would crash every route in the app, not just this header, before the
// try/catch below could run. The real modules are loaded with `await import()`
// inside the guarded block. Behaviour with secrets configured is unchanged.
import { IS_DESIGN_PREVIEW, noteDesignPreview } from "@/lib/preview/designPreview";
import { PREVIEW_NAV_CATEGORIES } from "@/lib/preview/previewNavCategories";
import SiteNav, { type NavCategory } from "@/components/nav/SiteNav";
import { toShopCardProducts } from "@/lib/shopCardProduct";

// Category/product nav data is identical for every visitor and rarely changes, but it was being
// re-queried (one query per category) on every page render, adding ~1s+ to routes like /checkout.
const getNavCategories = unstable_cache(
  async (): Promise<NavCategory[]> => {
    const { getPayload } = await import("payload");
    const { default: config } = await import("@payload-config");
    const payload = await getPayload({ config });

    const categoriesResult = await payload.find({
      collection: "categories",
      where: { isVisible: { equals: true } },
      sort: "sortOrder",
      limit: 12,
      depth: 0,
    });

    return Promise.all(
      (categoriesResult.docs ?? []).map(async (category) => {
        const productsResult = await payload.find({
          collection: "products",
          where: {
            and: [
              { categories: { contains: category.id } },
              { status: { equals: "active" } },
              { isVisible: { equals: true } },
            ],
          },
          limit: 10,
          depth: 1,
        });

        const dedupedProducts = toShopCardProducts((productsResult.docs ?? []) as any).slice(0, 3);

        return {
          id: String(category.id),
          name: category.name,
          slug: category.slug ?? "",
          products: dedupedProducts.map((card) => {
            const imageUrl = "/placeholder-product.svg";
            return {
              name: card.name,
              slug: card.slug,
              image: imageUrl,
              price: card.price,
            };
          }),
        };
      })
    );
  },
  ["site-nav-categories"],
  { revalidate: 300, tags: ["site-nav"] }
);

export default async function SiteHeader() {
  let categories: NavCategory[] = [];
  let wishlistCount = 0;
  let wishlistProductIds: string[] = [];
  let isAffiliate = false;

  // Development with no PAYLOAD_SECRET: serve static nav shape and skip Payload
  // and NextAuth entirely, so neither config module is evaluated and no
  // connection is attempted. Signed-in state is simply absent in preview mode —
  // there is no session store to read.
  if (IS_DESIGN_PREVIEW) {
    noteDesignPreview("components/nav/SiteHeader.tsx");
    return (
      <SiteNav
        categories={PREVIEW_NAV_CATEGORIES}
        wishlistCount={0}
        wishlistProductIds={[]}
        isAffiliate={false}
      />
    );
  }

  try {
    const { getPayload } = await import("payload");
    const { default: config } = await import("@payload-config");
    const { getPayloadUser } = await import("@/lib/auth/getPayloadUser");
    const { getAffiliateForUser } = await import("@/lib/affiliate/getAffiliateForUser");
    const payload = await getPayload({ config });

    categories = await getNavCategories();

    const user = await getPayloadUser();
    if (user) {
      isAffiliate = (await getAffiliateForUser(user.id))?.status === "approved";

      const wishlistResult = await payload.find({
        collection: "wishlists",
        where: { user: { equals: user.id } },
        limit: 1,
        overrideAccess: true,
      });
      const wishlistDoc = wishlistResult.docs?.[0];
      wishlistCount = wishlistDoc?.items?.length ?? 0;
      // Every id a card might use for a wishlisted product (database id, SKU, slug), so hearts on
      // multi-dosage cards (which are keyed by SKU) show as filled too.
      wishlistProductIds = Array.from(
        new Set(
          (wishlistDoc?.items ?? []).flatMap((item) => {
            const p: any = item.product;
            if (p === null || p === undefined) return [];
            return typeof p === "object" ? [String(p.id), p.sku, p.slug].filter(Boolean) : [String(p)];
          })
        )
      ) as string[];
    }
  } catch (err) {
    console.error("Failed to load nav data:", err);
    categories = [];
    wishlistCount = 0;
    wishlistProductIds = [];
  }

  return (
    <SiteNav
      categories={categories}
      wishlistCount={wishlistCount}
      wishlistProductIds={wishlistProductIds}
      isAffiliate={isAffiliate}
    />
  );
}
