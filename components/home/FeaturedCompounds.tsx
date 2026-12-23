"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ShopProductCard from "@/components/shop/ShopProductCard";
import type { ShopMockProduct } from "@/lib/shopCardProduct";

const ARROW_CLASS =
  "hidden sm:inline-flex w-11 h-11 items-center justify-center rounded-full border border-trl-black/15 bg-white text-trl-black transition-opacity hover:bg-trl-tealSoft/50 disabled:opacity-35 disabled:pointer-events-none";

/** One swipeable row of shop cards: six across on desktop, fewer on smaller screens. */
export default function FeaturedCompounds({ products }: { products: ShopMockProduct[] }) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () => {
      setAtStart(row.scrollLeft <= 4);
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 4);
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [products.length]);

  const scrollByPage = (direction: 1 | -1) => {
    const row = rowRef.current;
    row?.scrollBy({ left: direction * row.clientWidth, behavior: "smooth" });
  };

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="featured-compounds" className="bg-white pt-10 sm:pt-14 pb-6 sm:pb-10">
      <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="featured-compounds"
            className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] leading-tight text-trl-black"
          >
            Featured compounds
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <button type="button" aria-label="Previous products" disabled={atStart} onClick={() => scrollByPage(-1)} className={ARROW_CLASS}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button type="button" aria-label="Next products" disabled={atEnd} onClick={() => scrollByPage(1)} className={ARROW_CLASS}>
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link
              href="/shop"
              className="trl-pill inline-flex h-11 items-center rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 px-5 text-xs sm:text-sm font-semibold text-trl-black"
            >
              View all
            </Link>
          </div>
        </div>

        {/* The vertical padding keeps card shadows and the hover lift from being clipped. */}
        <ul
          ref={rowRef}
          className="no-scrollbar -mx-4 sm:-mx-6 px-4 sm:px-6 scroll-px-4 sm:scroll-px-6 pt-5 sm:pt-6 pb-8 flex items-stretch gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory"
        >
          {products.map((product, idx) => (
            <li
              key={product.id}
              className="snap-start shrink-0 w-[62%] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-5rem)/6)]"
            >
              {/* +4 keeps the card's colour order but skips its eager image loading. */}
              <ShopProductCard product={product} index={idx + 4} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
