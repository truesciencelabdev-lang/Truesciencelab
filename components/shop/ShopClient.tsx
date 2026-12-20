"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  FlaskConical,
  ShieldCheck,
  FileCheck2,
  Snowflake,
  Truck,
  RotateCcw,
  ArrowRight,
  Layers,
  ArrowUpDown,
} from "lucide-react";
import Footer from "@/components/Footer";
import ShopProductCard from "@/components/shop/ShopProductCard";
import FAQSection from "@/components/FAQSection";
import { DEFAULT_SHOP_FAQS } from "@/components/shop/ShopFaqSection";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { MASTER_CATEGORIES } from "@/lib/masterCatalogData";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const DEFAULT_SHOP_CATEGORIES = MASTER_CATEGORIES;


const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "≥99% HPLC Verified",
    desc: "Analytical reverse-phase purity standard",
  },
  {
    icon: FileCheck2,
    title: "Lot-Specific COA",
    desc: "Matching report included with each vial",
  },
  {
    icon: Snowflake,
    title: "Cold-Chain Lyophilized",
    desc: "Solid lyophilized powder sealed under vacuum",
  },
  {
    icon: Truck,
    title: "US Lab Direct",
    desc: "Same-day temperature-regulated dispatch",
  },
];

function formatCategoryTab(cat: string): string {
  return cat
    .replace(/\s*Research Compounds\s*/i, "")
    .replace(/\s*Secretagogue\s*/i, "")
    .replace(/\s*Supplies\s*/i, "")
    .trim()
    .toUpperCase();
}

function ShopClientInner({
  products,
  categories,
  loadError = false,
}: {
  products: ShopMockProduct[];
  categories: string[];
  /** True only when the Payload query threw. An empty catalog is NOT an error. */
  loadError?: boolean;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sectionRef = useRef<HTMLDivElement>(null);

  // No static fallback. Showing the 98-entry master catalog here advertised products that do
  // not exist in the database and cannot be bought — checkout resolves every line against
  // Payload and throws for anything it cannot find. An empty catalog renders the empty state;
  // a failed query renders the error state below. The two are never conflated.
  // `products` is a required array prop supplied by app/shop/page.tsx; no fallback, and no
  // logical expression that would churn the useMemo dependencies below.
  const activeProducts = products;
  const activeCategoryList =
    categories && categories.length > 0 ? categories : DEFAULT_SHOP_CATEGORIES;

  const slugify = (v: string) =>
    v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const categoryParam = searchParams.get("category");
  const activeCategory = categoryParam
    ? activeCategoryList.find((c) => {
        const cSlug = slugify(c);
        const pSlug = slugify(categoryParam);
        return cSlug === pSlug || cSlug.startsWith(pSlug) || pSlug.startsWith(cSlug);
      }) ?? null
    : null;

  const sort = (searchParams.get("sort") as SortKey | null) ?? "featured";
  const queryParam = searchParams.get("q") ?? "";
  const [searchText, setSearchText] = useState(queryParam);

  const updateParams = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const setActiveCategory = (category: string | null) =>
    updateParams({ category: category ? slugify(category) : null });

  // Debounce search query
  useEffect(() => {
    if (searchText === queryParam) return;
    const t = setTimeout(() => updateParams({ q: searchText.trim() || null }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  // Compute live counts per category for the UI
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of activeCategoryList) {
      const catSlug = slugify(cat);
      counts[cat] = activeProducts.filter(
        (p) => slugify(p.category || "") === catSlug || slugify(p.type || "") === catSlug
      ).length;
    }
    return counts;
  }, [activeProducts, activeCategoryList]);

  const filteredProducts = useMemo(() => {
    let list = activeCategory
      ? activeProducts.filter(
          (p) =>
            slugify(p.category || "") === slugify(activeCategory) ||
            slugify(p.type || "") === slugify(activeCategory)
        )
      : activeProducts;

    const q = queryParam.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        `${p.name} ${p.category} ${p.type} ${p.description}`.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [activeProducts, activeCategory, queryParam, sort]);

  return (
    <main ref={sectionRef} className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans">
      <div className="w-full">

      {/* ========================================================================= */}
      {/* 1. SHOP HERO HEADER — PASTEL ATMOSPHERIC WASH + CONTROLS                  */}
      {/* ========================================================================= */}
      <section className="pt-10 sm:pt-14 pb-8 sm:pb-10 trl-wash-page border-b border-trl-black/[0.06]">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6">

          {/* Wayfinding Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Catalog", href: activeCategory ? "/shop" : undefined },
                ...(activeCategory ? [{ label: activeCategory }] : []),
              ]}
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-trl-black/10 text-trl-tealDark text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  True Science Lab · {activeProducts.length} Compounds
                </span>
                <span className="px-3 py-1 rounded-full bg-trl-black text-white text-[10px] font-bold uppercase tracking-[0.12em]">
                  ≥99% HPLC Verified
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.04] tracking-[-0.03em] text-trl-black">
                {activeCategory ? formatCategoryTab(activeCategory) : "Research compounds"}
              </h1>
              <p className="text-sm sm:text-[15px] leading-relaxed text-trl-muted max-w-xl">
                US-synthesized lyophilized peptides and analytical reagents, independently verified for identity and purity with lot-matched Certificates of Analysis.
              </p>
            </div>

            {/* Right Controls: Pill Search & Sort */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search compounds..."
                  aria-label="Search compounds"
                  className="w-full bg-white border border-trl-black/12 rounded-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-trl-black placeholder:text-slate-400 focus:outline-none focus:border-trl-tealDark shadow-2xs transition-all"
                />
              </div>

              <div className="flex items-center gap-2 border border-trl-black/12 hover:border-trl-black/30 rounded-full px-4 py-2.5 bg-white shadow-2xs transition-colors cursor-pointer shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5 text-trl-tealDark shrink-0" />
                <select
                  value={sort}
                  onChange={(e) =>
                    updateParams({ sort: e.target.value === "featured" ? null : e.target.value })
                  }
                  aria-label="Sort products"
                  className="bg-transparent text-xs sm:text-sm font-semibold text-trl-black focus:outline-none cursor-pointer"
                >
                  <option value="featured">Most popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CATEGORY NAVIGATION PILL BAR                                           */}
      {/* ========================================================================= */}
      <div className="relative bg-white/85 backdrop-blur-xl border-b border-trl-black/[0.06]">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar py-3 overscroll-x-contain">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                activeCategory === null
                  ? "bg-trl-black text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-trl-tealSoft hover:text-trl-tealDark"
              }`}
            >
              <span>All Compounds</span>
              <span className={`text-[10px] ${activeCategory === null ? "text-trl-teal" : "text-slate-400"}`}>
                {activeProducts.length}
              </span>
            </button>

            {activeCategoryList.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "bg-trl-black text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                  }`}
                >
                  <span>{formatCategoryTab(category)}</span>
                  <span className={`text-[10px] ${isActive ? "text-trl-teal" : "text-slate-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. PRODUCT CATALOG GRID                                                   */}
      {/* ========================================================================= */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-10 sm:py-14">

        {/* Results Counter / Category Status */}
        <div className="flex items-center justify-between mb-5 sm:mb-6 pb-2.5 sm:pb-3 border-b border-trl-black/10">
          <div className="text-xs sm:text-sm font-medium text-trl-black/60 flex items-center gap-2">
            <Layers className="w-4 h-4 text-trl-tealDark shrink-0" />
            <span>
              Found <span className="font-bold text-trl-black">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "Compound" : "Compounds"}
              {activeCategory && (
                <span>
                  {" "}
                  in <span className="text-trl-black font-semibold">&ldquo;{activeCategory}&rdquo;</span>
                </span>
              )}
              {queryParam && (
                <span>
                  {" "}
                  matching <span className="text-trl-black font-semibold">&ldquo;{queryParam}&rdquo;</span>
                </span>
              )}
            </span>
          </div>

          {(activeCategory || queryParam) && (
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.replace(pathname, { scroll: false });
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-trl-tealDark hover:text-trl-black transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Database error state */}
        {loadError ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-[#FCA5A5] rounded-2xl bg-[#FEF2F2]">
            <div className="w-14 h-14 rounded-full bg-[#B91C1C]/5 border border-[#B91C1C]/15 flex items-center justify-center text-[#B91C1C] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#7F1D1D] mb-1.5">Catalog Temporarily Unavailable</h3>
            <p className="text-xs sm:text-sm text-[#991B1B] max-w-md leading-relaxed mb-6">
              We could not load the product catalog just now. This is a temporary problem on our
              side, not an empty catalog. Please refresh in a moment.
            </p>
            <button
              type="button"
              onClick={() => router.refresh()}
              className="px-6 py-2.5 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xs"
            >
              Retry
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-[#0B0F0E]/15 rounded-2xl bg-[#E3FBF4]/60">
            <div className="w-14 h-14 rounded-full bg-[#0B0F0E]/5 border border-[#0B0F0E]/15 flex items-center justify-center text-[#0B0F0E] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold text-[#0B0F0E] mb-1.5">No Matching Research Peptides</h3>
            <p className="text-xs sm:text-sm text-[#4B5563] max-w-md leading-relaxed mb-6">
              {queryParam
                ? `No chemical formulations matched "${queryParam}". Try searching by peptide name (e.g., BPC-157, Semax) or view all categories.`
                : "No products currently listed in this category."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.replace(pathname, { scroll: false });
              }}
              className="px-6 py-2.5 rounded-full bg-[#0B0F0E] hover:bg-[#121917] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
            >
              View Full Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-4">
            {filteredProducts.map((product, index) => (
              <ShopProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

      </section>

      {/* ========================================================================= */}
      {/* 4. ANALYTICAL TRUST PILLARS & COA LOOKUP BANNER                           */}
      {/* ========================================================================= */}
      <section className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 space-y-6">
        
        {/* 4 Analytical & Quality Assurance Pillars */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="shrink-0 w-[260px] sm:w-auto snap-start bg-trl-cream rounded-xl p-4 sm:p-5 border border-trl-black/8 shadow-2xs flex items-center gap-3 sm:gap-3.5 hover:border-trl-teal/40 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-trl-black text-trl-teal flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-trl-black">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] text-trl-black/55 leading-tight mt-0.5">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Black COA Verification Banner */}
        <div className="relative bg-trl-black rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_18px_45px_rgba(11,15,14,0.14)] overflow-hidden">
          {/* Decorative vial glow, right edge, hidden on small screens */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 w-56 h-56 opacity-80"
          >
            <div className="absolute inset-0 rounded-full bg-trl-teal/20 blur-2xl" />
            <Image
              src="/assets/brand/tsl-retatrutide-vial.png"
              alt=""
              fill
              sizes="224px"
              className="object-contain p-4"
            />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-trl-teal block mb-1.5">
              Quality Assurance &amp; Compliance
            </span>
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Have a Vial in Your Laboratory? Verify Its Analysis.
            </h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              Every shipment is keyed to a unique batch number printed on the vial label. Use our verification portal to retrieve the exact Certificate of Analysis (HPLC chromatogram and mass spectrometry report) for your lot.
            </p>
          </div>

          <Link
            href="/certificates"
            className="relative z-10 px-7 py-3.5 rounded-full bg-white hover:bg-trl-tealSoft text-trl-black text-xs font-bold uppercase tracking-[0.14em] transition-all shadow-sm shrink-0 flex items-center gap-2 group w-full md:w-auto justify-center"
          >
            <span>Verify Lot COA</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      </div>

      {/* Unified FAQ Section */}
      <FAQSection
        id="shop-faq"
        title={
          <>
            Catalog FAQ,
            <br />
            Answered Clearly
          </>
        }
        subtitle="Key laboratory information regarding compound purity, cold-chain handling, reconstitution guidelines, and compliance standards."
        faqs={DEFAULT_SHOP_FAQS}
      />

      {/* Unified True Science Lab Footer */}
      <Footer />
    </main>
  );
}

export default function ShopClient({
  products,
  categories,
  loadError = false,
}: {
  products: ShopMockProduct[];
  categories: string[];
  loadError?: boolean;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ShopClientInner products={products} categories={categories} loadError={loadError} />
    </Suspense>
  );
}
