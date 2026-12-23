"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  Loader2,
  ArrowRight,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Layers,
} from "lucide-react";
import { formatUsd } from "@/lib/types/shop";

export type SearchResult = {
  id: string;
  name: string;
  slug: string;
  price: number;
  imageUrl: string | null;
  category?: string | null;
};

const POPULAR_COMPOUNDS = [
  "BPC-157",
  "GLP-1TRZ",
  "GLP-3RTA",
  "TB-500",
  "NAD+",
  "Epitalon",
  "Sermorelin",
  "CJC-1295",
];

const QUICK_CATEGORIES = [
  { name: "GLP-1 Incretin Analogs", slug: "glp-1" },
  { name: "Tissue & Recovery", slug: "recovery" },
  { name: "Longevity & Cellular", slug: "longevity" },
  { name: "Growth Hormone Secretagogues", slug: "growth-hormone" },
];

export default function SearchOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus on open, reset on close
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    setQuery("");
    setResults([]);
    setHasSearched(false);
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Debounced search query
  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        const data = await res.json();
        setResults(Array.isArray(data) ? data : []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
        setHasSearched(true);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-20 md:pt-24 px-3 sm:px-4 bg-trl-navy/55 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search research peptide catalog"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-[26px] sm:rounded-[30px] border border-trl-black/[0.08] shadow-[0_32px_90px_-20px_rgba(10,25,48,0.45)] overflow-hidden flex flex-col max-h-[82vh] transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ========================================================= */}
        {/* Midnight Navy Search Header Bar (TSL Theme)               */}
        {/* ========================================================= */}
        <div className="trl-night-surface flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-white/10 text-white">
          <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <Search className="w-4 h-4 text-trl-teal" />
          </span>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search research peptides, formulations, or CAS#..."
            className="flex-1 bg-transparent text-white placeholder:text-white/50 text-sm sm:text-base font-medium outline-none"
            aria-label="Search peptides"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="text-white/60 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-bold text-white/70 bg-white/10 border border-white/15 rounded-md font-mono">
            ESC
          </kbd>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ========================================================= */}
        {/* Main Content Area                                         */}
        {/* ========================================================= */}
        <div className="overflow-y-auto p-5 sm:p-6 flex-1 min-h-[260px] no-scrollbar bg-white">
          {/* 1. Loading State */}
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <Loader2 className="w-6 h-6 text-trl-tealDark animate-spin" />
              <p className="text-sm font-semibold text-trl-black">
                Querying verified peptide archive...
              </p>
              <span className="text-xs text-trl-muted">
                Filtering analytical purity grades &amp; lot records
              </span>
            </div>
          ) : query.trim() && hasSearched && results.length === 0 ? (
            /* 2. Empty State */
            <div className="flex flex-col items-center justify-center py-12 text-center px-4">
              <div className="w-12 h-12 rounded-2xl bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mb-3">
                <FlaskConical className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-semibold text-trl-black">
                No Matching Research Peptides
              </h3>
              <p className="text-xs sm:text-sm text-trl-muted max-w-sm mt-1 mb-6 leading-relaxed">
                No chemical formulations matched &ldquo;{query}&rdquo;. Check the spelling or
                browse by primary receptor pathway.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="trl-pill px-5 py-2 rounded-full text-xs font-semibold bg-white border border-trl-black/12 text-trl-black hover:bg-[#F6F8FC] cursor-pointer"
                >
                  Clear Search
                </button>
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="trl-pill px-5 py-2 rounded-full text-xs font-semibold bg-trl-black text-white hover:bg-trl-navy"
                >
                  Browse Full Catalog
                </Link>
              </div>
            </div>
          ) : results.length > 0 ? (
            /* 3. Search Results Grid */
            <div className="space-y-3.5">
              <div className="flex items-center justify-between pb-2.5 border-b border-trl-black/[0.06] px-1">
                <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                  {results.length} Verified {results.length === 1 ? "Compound" : "Compounds"} Found
                </span>
                <Link
                  href={`/shop?q=${encodeURIComponent(query.trim())}`}
                  onClick={onClose}
                  className="text-xs font-semibold text-trl-black hover:text-trl-tealDark flex items-center gap-1 group transition-colors"
                >
                  <span>View in catalog</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={onClose}
                    className="group relative flex items-center gap-3 p-2.5 sm:p-3 rounded-2xl bg-white hover:bg-[#F6F8FC] border border-trl-black/[0.07] hover:border-trl-tealDark/30 shadow-2xs hover:shadow-[0_12px_28px_-12px_rgba(10,25,48,0.16)] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {/* Vial Thumbnail */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-xl bg-[#F6F8FC] border border-trl-black/[0.06] flex items-center justify-center p-1 relative overflow-hidden">
                      {product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-trl-muted">
                          <FlaskConical className="w-5 h-5 text-trl-tealDark" />
                          <span className="text-[7.5px] font-bold tracking-widest uppercase mt-0.5">
                            RUO
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Metadata */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-1.5 py-0.5 rounded-full">
                          ≥99% HPLC
                        </span>
                        {product.category && (
                          <span className="text-[9px] font-medium uppercase tracking-wider text-trl-muted truncate">
                            {product.category}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-trl-black truncate transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs font-semibold text-trl-tealDark mt-0.5 tabular-nums">
                        {product.price > 0 ? formatUsd(product.price) : "Contact for price"}
                      </p>
                    </div>

                    {/* Hover Arrow Pill */}
                    <div className="w-7 h-7 rounded-full bg-[#F6F8FC] border border-trl-black/[0.07] group-hover:bg-trl-black group-hover:border-trl-black group-hover:text-white text-trl-muted flex items-center justify-center shrink-0 transition-all duration-200">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            /* 4. Initial State: Quick Search Recommendations */
            <div className="space-y-6 py-1">
              {/* Popular Formulations */}
              <div>
                <div className="flex items-center gap-1.5 mb-3 px-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-trl-tealDark" />
                  <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                    Popular Research Formulations
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_COMPOUNDS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setQuery(item)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#F6F8FC] hover:bg-trl-black text-trl-black hover:text-white border border-trl-black/[0.07] hover:border-trl-black transition-all cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Research Categories */}
              <div>
                <div className="flex items-center gap-1.5 mb-3 px-0.5">
                  <Layers className="w-3.5 h-3.5 text-trl-tealDark" />
                  <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                    Explore By Research Pathway
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {QUICK_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                      onClick={onClose}
                      className="group flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-[#F6F8FC] hover:bg-trl-tealSoft/60 border border-trl-black/[0.06] hover:border-trl-tealDark/25 transition-all"
                    >
                      <span className="text-xs font-semibold text-trl-black truncate">
                        {cat.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-trl-muted group-hover:text-trl-tealDark group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Direct Catalog Action (Midnight Navy TSL Banner) */}
              <div className="pt-1">
                <Link
                  href="/shop"
                  onClick={onClose}
                  className="trl-night-surface w-full flex items-center justify-between px-4 sm:px-5 py-3.5 rounded-full text-white shadow-[0_12px_28px_-14px_rgba(10,25,48,0.45)] hover:opacity-95 transition-opacity group"
                >
                  <div className="flex items-center gap-2.5">
                    <FlaskConical className="w-4 h-4 text-trl-teal shrink-0" />
                    <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-white">
                      Browse Complete Master Peptide Catalog
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-trl-teal bg-white/10 px-3 py-1 rounded-full flex items-center gap-1.5 shrink-0">
                    All 98 Lots
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================= */}
        {/* Bottom Compliance & Verification Bar                      */}
        {/* ========================================================= */}
        <div className="px-5 sm:px-6 py-3 border-t border-trl-black/[0.06] bg-[#F6F8FC] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-trl-muted">
          <span className="flex items-center gap-1.5 font-semibold text-trl-black uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-trl-tealDark shrink-0" />
            Research Use Only (RUO) • COA Verified On Every Lot
          </span>
          <span className="hidden sm:inline text-trl-muted/80 font-mono text-[10px]">
            ESC to close • Enter to select
          </span>
        </div>
      </div>
    </div>
  );
}
