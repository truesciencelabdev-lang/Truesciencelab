"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Check, ShieldCheck } from "lucide-react";
import { useWishlistToggle } from "@/components/wishlist/useWishlistToggle";
import { useCartStore } from "@/lib/cart/store";
import {
  getProductDisplayDetails,
  type ShopMockProduct,
} from "@/lib/shopCardProduct";
import { resolveProductImageUrl, hasFullBleedStudioPhotography } from "@/lib/products/productImage";

export type { ShopMockProduct };

interface ShopProductCardProps {
  product: ShopMockProduct;
  variant?: "dark" | "light";
  index?: number;
}

const CARD_STAGES = [
  {
    wall: "bg-[linear-gradient(180deg,#E9F3F0_0%,#F4F8F7_100%)]",
    shelfTop: "bg-[linear-gradient(180deg,#C9DDD6_0%,#D7E7E2_100%)]",
    shelfFront: "bg-[#B1CCC3]",
  },
  {
    wall: "bg-[linear-gradient(180deg,#E9EFF8_0%,#F3F6FB_100%)]",
    shelfTop: "bg-[linear-gradient(180deg,#C7D6EA_0%,#D6E2F1_100%)]",
    shelfFront: "bg-[#AEBFD8]",
  },
  {
    wall: "bg-[linear-gradient(180deg,#ECEAF6_0%,#F4F3FA_100%)]",
    shelfTop: "bg-[linear-gradient(180deg,#D0CBE5_0%,#DDD8EE_100%)]",
    shelfFront: "bg-[#B8B1D3]",
  },
  {
    wall: "bg-[linear-gradient(180deg,#EAEFED_0%,#F3F6F5_100%)]",
    shelfTop: "bg-[linear-gradient(180deg,#CAD6D1_0%,#D8E2DE_100%)]",
    shelfFront: "bg-[#B0C0B9]",
  },
];

export default function ShopProductCard({
  product,
  index = 0,
}: ShopProductCardProps) {
  const [selectedDosage] = useState(
    product.dosageOptions && product.dosageOptions.length > 0
      ? product.dosageOptions[0]
      : "Standard"
  );
  const [addedJustNow, setAddedJustNow] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const displayDetails = getProductDisplayDetails(product, selectedDosage);
  const displayPrice = displayDetails.price;
  const displayImage = resolveProductImageUrl({
    name: product.name,
    slug: product.slug,
    dosage: selectedDosage,
    dbImageUrl: displayDetails.image || product.image,
  });

  const onRequest = !(displayPrice > 0);
  const priceText = onRequest ? "Contact us" : `$${displayPrice.toFixed(2)}`;
  const stage = CARD_STAGES[index % CARD_STAGES.length];
  const isStudioPhoto = hasFullBleedStudioPhotography(product.name, product.slug, displayImage);

  const {
    isWishlisted,
    isPending: wishlistPending,
    toggle: toggleWishlist,
  } = useWishlistToggle({
    id: displayDetails.sku || product.id,
    aliases: [displayDetails.sku || product.id, product.id, product.slug],
    variantSku: displayDetails.variantSku,
    price: displayPrice,
  });

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist();
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        id: displayDetails.sku,
        name: product.name,
        imageUrl: displayImage,
        slug: product.slug,
      },
      displayDetails.variantSku,
      1,
      displayPrice,
      selectedDosage
    );
    setAddedJustNow(true);
    setTimeout(() => setAddedJustNow(false), 1600);
  };

  return (
    <div className="w-full h-full">
      <div className="group relative h-full bg-white rounded-[22px] border border-trl-black/[0.07] shadow-[0_6px_22px_-12px_rgba(10,25,48,0.14)] hover:shadow-[0_18px_36px_-16px_rgba(10,25,48,0.24)] flex flex-col justify-between overflow-hidden hover:-translate-y-0.5 transition-all duration-300 w-full">
        {/* Full card clickable link */}
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 z-20"
          aria-label={`View ${product.name}`}
        />

        {/* Flush Edge-to-Edge Studio Shelf Product Stage */}
        <div
          className={`relative w-full aspect-[4/4.15] overflow-hidden ${stage.wall}`}
        >
          {/* Studio Shelf Surface (bottom ~28%) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[29%] flex flex-col justify-end pointer-events-none"
          >
            <div className={`w-full flex-1 ${stage.shelfTop} border-t border-white/60`} />
            <div className={`w-full h-[18%] ${stage.shelfFront} shadow-[inset_0_2px_4px_rgba(255,255,255,0.28)]`} />
          </div>

          {/* Grounded Contact Shadow beneath right-aligned vial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] left-[59%] -translate-x-1/2 w-[38%] h-[5%] rounded-full bg-trl-black/22 blur-[6px]"
          />

          {/* Top-Left Quality / Status Pill */}
          {product.featured ? (
            <span className="font-ui absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.02em] text-white bg-trl-navy px-2.5 py-1 rounded-full pointer-events-none shadow-[0_4px_12px_rgba(10,25,48,0.28)]">
              <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
              Popular
            </span>
          ) : (
            <span className="font-ui absolute top-2.5 left-2.5 z-10 inline-flex items-center text-[10px] font-bold text-white bg-trl-navy/90 px-2.5 py-1 rounded-full pointer-events-none shadow-[0_4px_12px_rgba(10,25,48,0.2)]">
              {selectedDosage}
            </span>
          )}

          {/* Top-Right Wishlist Button */}
          <button
            type="button"
            disabled={wishlistPending}
            onClick={handleWishlistClick}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-2.5 right-2.5 z-30 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-trl-black flex items-center justify-center active:scale-90 transition-all touch-manipulation cursor-pointer shadow-sm"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isWishlisted ? "fill-red-600 text-red-600" : "text-trl-black/65"
              }`}
            />
          </button>

          {/* The COA pill and purity bar appear only when a certificate figure is on file. */}
          {product.purity && (
          <Link
            href={`/certificates?q=${encodeURIComponent(product.name)}`}
            onClick={(e) => e.stopPropagation()}
            className="font-ui absolute bottom-2.5 left-2.5 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white hover:bg-white text-trl-black text-[11px] font-bold shadow-[0_4px_14px_rgba(11,15,14,0.12)] transition-transform hover:scale-[1.03]"
          >
            <Check className="w-3 h-3 text-emerald-600 stroke-[2.75]" />
            <span>View COA</span>
          </Link>
          )}

          {/* Full-bleed 1:1 square store-card scene */}
          {isStudioPhoto ? (
            <Image
              src={displayImage}
              alt={product.name}
              fill
              // Cropping a 3:2 shot into a near-square card draws it ~1.6x wider than the card.
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 53vw, 420px"
              priority={index < 4}
              className="object-cover object-[78%_center] group-hover:scale-[1.04] transition-transform duration-300 pointer-events-none"
            />
          ) : (
            <div className="pointer-events-none absolute inset-x-0 top-[4%] bottom-[11%] flex items-end justify-end pr-[4%] sm:pr-[5%]">
              <div className="relative w-[72%] h-full">
                <Image
                  src={displayImage}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  priority={index < 4}
                  className="object-contain object-bottom drop-shadow-[0_10px_14px_rgba(11,15,14,0.18)] group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          )}
        </div>

        {/* Crisp White Content Body */}
        <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-1 bg-white">
          <div className="pointer-events-none">
            <h3 className="font-sans text-[14px] sm:text-[15px] font-bold text-trl-black tracking-tight leading-snug line-clamp-1">
              {product.name}
            </h3>

            {/* Price Row: subtle "From" + bold prominent price */}
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-xs font-medium text-slate-500">{onRequest ? "Price" : "From"}</span>
              <span className="text-[17px] sm:text-[19px] font-extrabold text-trl-black tracking-tight tabular-nums leading-none">
                {priceText}
              </span>
            </div>

            {product.purity && (
            <div className="mt-2.5 w-full flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#E9F9EF] text-[#0E7A3E] text-[10px] sm:text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#0E7A3E]" />
              <span className="truncate">{product.purity}</span>
            </div>
            )}
          </div>

          {/* Full-Width Obsidian Pill Add Button */}
          <div className="mt-3">
            {onRequest ? (
              <Link
                href="/contact-us"
                className="relative z-30 w-full inline-flex items-center justify-center py-2.5 px-4 rounded-full text-xs sm:text-[13px] font-bold bg-trl-black hover:bg-trl-navy text-white transition-colors"
              >
                Contact for price
              </Link>
            ) : (
            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
              className={`relative z-30 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs sm:text-[13px] font-bold tracking-[0.01em] cursor-pointer shadow-[0_6px_14px_-4px_rgba(11,15,14,0.35)] transition-all duration-200 active:scale-[0.98] ${
                addedJustNow
                  ? "bg-trl-tealDark text-white"
                  : "bg-trl-black hover:bg-trl-navy text-white"
              }`}
            >
              {addedJustNow ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  <span>Added</span>
                </>
              ) : (
                <span>Add</span>
              )}
            </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
