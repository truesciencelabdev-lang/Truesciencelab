"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { ShopMockProduct } from "@/lib/shopCardProduct";

interface FeaturedItem {
  id: string;
  tag: string;
  name: string;
  priceTag: string;
  image: string;
  slug: string;
  subtitle: string;
}

const DEFAULT_FEATURED_PRODUCTS: FeaturedItem[] = [
  {
    id: "klow-60mg",
    tag: "Multi-Blend",
    name: "KLOW · 60 mg",
    priceTag: "$89.99",
    image: "/assets/heramino-klow-60mg.png",
    slug: "klow",
    subtitle: "Synergistic repair & recovery blend",
  },
  {
    id: "glow-30mg",
    tag: "Dermal",
    name: "GLOW · 30 mg",
    priceTag: "$74.99",
    image: "/assets/heramino-glow-30mg.png",
    slug: "glow",
    subtitle: "GHK-Cu cellular regeneration complex",
  },
  {
    id: "selank-20mg",
    tag: "Nootropic",
    name: "Selank · 20 mg",
    priceTag: "$54.99",
    image: "/assets/heramino-selank-20mg.png",
    slug: "selank",
    subtitle: "Anxiolytic neuropeptide sequence",
  },
  {
    id: "semax-10mg",
    tag: "Cognitive",
    name: "Semax · 10 mg",
    priceTag: "$49.99",
    image: "/assets/heramino-semax-10mg.png",
    slug: "semax",
    subtitle: "BDNF neuroprotective peptide",
  },
];

const TARGET_FEATURED_SPECS = [
  { match: "klow", altMatch: undefined, fallback: DEFAULT_FEATURED_PRODUCTS[0] },
  { match: "glow", altMatch: undefined, fallback: DEFAULT_FEATURED_PRODUCTS[1] },
  { match: "selank", altMatch: undefined, fallback: DEFAULT_FEATURED_PRODUCTS[2] },
  { match: "semax", altMatch: undefined, fallback: DEFAULT_FEATURED_PRODUCTS[3] },
];

interface BestSellingProductsProps {
  products?: ShopMockProduct[];
}

function FeaturedEditorialCard({ item }: { item: FeaturedItem }) {
  return (
    <Link
      href={`/product/${item.slug}`}
      style={{ fontFamily: "var(--font-opensans), system-ui, sans-serif" }}
      className="group bg-white rounded-[14px] border border-[#0B162C]/10 p-3.5 sm:p-4 shadow-[0_2px_12px_rgba(26,23,21,0.04)] hover:shadow-[0_10px_28px_rgba(26,23,21,0.08)] transition-all duration-300 flex flex-col justify-between"
    >
      {/* Top Inner Warm Taupe Image Box */}
      <div className="relative w-full aspect-square rounded-[10px] bg-[#E8E0D8] overflow-hidden flex items-center justify-center">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority
          className="object-contain p-4 group-hover:scale-[1.04] transition-transform duration-500 ease-out"
        />
      </div>

      {/* Bottom Product Info & Full-Width Sage Action Button */}
      <div className="pt-4 flex flex-col">
        <h3 className="text-[15px] sm:text-[16px] font-medium text-white tracking-tight leading-snug line-clamp-1">
          {item.name}
        </h3>
        <span className="mt-1.5 text-[14px] font-normal text-[#4C473E]">
          {item.priceTag}
        </span>

        <span
          style={{ backgroundColor: "#2563EB", color: "#0B162C" }}
          className="mt-4 w-full py-2.5 rounded-[8px] text-[12.5px] font-medium text-center transition-opacity group-hover:opacity-90"
        >
          Select options
        </span>
      </div>
    </Link>
  );
}

function MobilePeekCard({ item, isActive }: { item: FeaturedItem; isActive: boolean }) {
  return (
    <Link
      href={`/product/${item.slug}`}
      style={{
        fontFamily: "var(--font-opensans), system-ui, sans-serif",
        background: "linear-gradient(160deg, #6B4423 0%, #4A2B12 55%, #2D1808 100%)",
      }}
      className={`snap-center shrink-0 w-[66vw] max-w-[260px] rounded-[24px] p-4 text-white shadow-[0_18px_40px_rgba(28,16,8,0.28)] flex flex-col justify-between transition-all duration-300 ${
        isActive ? "scale-100 opacity-100" : "scale-[0.92] opacity-85"
      }`}
    >
      {/* Contained Product Image Box */}
      <div className="relative w-full aspect-[4/3] rounded-[16px] bg-[#F5F1EB] overflow-hidden flex items-center justify-center p-2">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="240px"
          priority
          className="object-contain p-2"
        />
      </div>

      {/* Product Title, Tag Pill & Subtitle */}
      <div className="mt-3.5">
        <h3 className="text-[18px] font-semibold tracking-tight text-white leading-snug line-clamp-1">
          {item.name}
        </h3>

        <span className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-medium text-[#F5F1EB]">
          <span>★</span>
          <span>{item.tag}</span>
        </span>

        <p className="mt-2 text-[12px] text-[#E6DCD1] leading-snug line-clamp-1">
          {item.subtitle}
        </p>
      </div>

      {/* Bottom Price & White Circular + Action */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[18px] font-bold tracking-tight text-white">
          {item.priceTag}
        </span>

        <span
          aria-hidden="true"
          className="w-10 h-10 rounded-full bg-white text-[#6B4423] flex items-center justify-center shadow-md"
        >
          <Plus className="w-5 h-5 stroke-[2.2]" />
        </span>
      </div>
    </Link>
  );
}

export default function BestSellingProducts({ products }: BestSellingProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const handleMobileScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const containerCenter = el.scrollLeft + el.clientWidth / 2;
    const cards = Array.from(el.children) as HTMLElement[];
    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(containerCenter - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeMobileIndex) {
      setActiveMobileIndex(closestIdx);
    }
  };

  const displayItems: FeaturedItem[] = TARGET_FEATURED_SPECS.map(({ match, altMatch, fallback }) => {
    const matched = products?.find((p) => {
      const key = `${p.slug} ${p.name}`.toLowerCase();
      return key.includes(match) || (altMatch ? key.includes(altMatch) : false);
    });
    if (!matched) return fallback;
    return {
      id: matched.id,
      tag: matched.category || fallback.tag,
      name: matched.name,
      priceTag: `$${matched.price.toFixed(2)}`,
      image: fallback.image,
      slug: matched.slug,
      subtitle: fallback.subtitle,
    };
  });

  return (
    <section
      id="featured-products"
      className="w-full bg-[#060B18] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-20 border-b border-[#0B162C]/10"
    >
      <div className="max-w-[1320px] mx-auto w-full">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9A7B56] block mb-1.5">
              Featured Compounds
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-serif font-normal tracking-[-0.02em] text-white">
              Featured Research Products
            </h2>
          </div>

          <Link
            href="/shop"
            className="self-start sm:self-auto px-6 py-3 rounded-none bg-[#1C1410] hover:bg-[#2A1F19] text-[#F5F1EB] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors shrink-0"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>

        {/* Mobile Peek Carousel (< 640px) */}
        <div
          ref={scrollRef}
          onScroll={handleMobileScroll}
          className="sm:hidden -mx-4 px-[17vw] pt-2 pb-6 flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar"
        >
          {displayItems.map((item, idx) => (
            <MobilePeekCard
              key={item.id}
              item={item}
              isActive={idx === activeMobileIndex}
            />
          ))}
        </div>

        {/* 4-Card Editorial Grid for Tablet & Desktop (sm+) */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayItems.map((item) => (
            <FeaturedEditorialCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom Centered Progress Indicator */}
        <div className="mt-4 sm:hidden flex items-center justify-center gap-2" aria-hidden="true">
          {displayItems.map((item, idx) => (
            <span
              key={item.id}
              className={`h-[2px] transition-all duration-300 ${
                idx === activeMobileIndex ? "w-6 bg-[#0B162C]" : "w-4 bg-[#0B162C]/20"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 hidden sm:flex items-center justify-center gap-2" aria-hidden="true">
          <span className="w-6 h-[2px] bg-[#0B162C]" />
          <span className="w-6 h-[2px] bg-[#0B162C]/20" />
          <span className="w-6 h-[2px] bg-[#0B162C]/20" />
        </div>
      </div>
    </section>
  );
}
