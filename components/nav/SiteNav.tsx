"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Menu, Search, User, X } from "lucide-react";
import CartTriggerButton from "@/components/cart/CartTriggerButton";
import SearchOverlay from "@/components/nav/SearchOverlay";
import TSLLogo from "@/components/icons/TSLLogo";
import { useWishlistStore } from "@/lib/wishlist/store";

const NAV_LINKS: Array<{
  label: string;
  href: string;
  badge?: string;
}> = [
  { label: "Research Compounds", href: "/shop" },
  { label: "Calculator", href: "/peptide-calculator", badge: "New" },
  { label: "COAs", href: "/certificates" },
  { label: "About", href: "/about-us" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
];

export interface NavCategoryProduct {
  name: string;
  slug: string;
  image: string | null;
  price: number;
}

export interface NavCategory {
  id: string;
  name: string;
  slug: string;
  products: NavCategoryProduct[];
}

interface SiteNavProps {
  categories?: NavCategory[];
  wishlistCount?: number;
  wishlistProductIds?: string[];
  isAffiliate?: boolean;
}

export default function SiteNav({
  wishlistProductIds = [],
}: SiteNavProps) {
  const setWishlistKeys = useWishlistStore((s) => s.setKeys);
  const wishlistSignature = wishlistProductIds.join(",");
  useEffect(() => {
    setWishlistKeys(wishlistSignature ? wishlistSignature.split(",") : []);
  }, [wishlistSignature, setWishlistKeys]);

  const pathname = usePathname();
  const { status } = useSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auth pages render their own minimalist shell; all storefront routes share the unified floating pill header
  if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
    return null;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "SiteNavigationElement",
                position: 1,
                name: "Research Compounds",
                description: "High-purity research peptides verified by third-party HPLC testing.",
                url: "https://truesciencelab.com/shop",
              },
              {
                "@type": "SiteNavigationElement",
                position: 2,
                name: "Peptide Reconstitution Calculator",
                description: "Interactive dosage and bacteriostatic water reconstitution calculator.",
                url: "https://truesciencelab.com/peptide-calculator",
              },
              {
                "@type": "SiteNavigationElement",
                position: 3,
                name: "COAs",
                description: "Batch-specific HPLC and mass spectrometry lab testing certificates.",
                url: "https://truesciencelab.com/certificates",
              },
              {
                "@type": "SiteNavigationElement",
                position: 4,
                name: "About",
                description: "American research peptide supplier committed to verified analytical purity.",
                url: "https://truesciencelab.com/about-us",
              },
              {
                "@type": "SiteNavigationElement",
                position: 5,
                name: "Contact",
                description: "Contact True Science Lab customer and laboratory support.",
                url: "https://truesciencelab.com/contact-us",
              },
            ],
          }),
        }}
      />

      {/* 1. Floating Frosted-Glass Pill Header */}
      <div className="sticky top-2.5 sm:top-3.5 z-50 w-full px-2.5 sm:px-6 pointer-events-none">
        <header className="pointer-events-auto max-w-[1392px] mx-auto rounded-full trl-glass-nav px-3 sm:px-6 h-[58px] sm:h-[70px] flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="shrink-0 pl-0 sm:pl-1"
            aria-label="True Science Lab — Home"
          >
            <TSLLogo variant="dark" />
          </Link>

          {/* Center: Clean Pill Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-trl-tealSoft/90 text-trl-tealDark font-semibold"
                      : "text-trl-black/80 hover:text-trl-black hover:bg-trl-black/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="font-ui px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-semibold leading-none">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Pill Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              aria-label="Search compounds"
              title="Search catalog (Ctrl+K)"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-700 hover:text-trl-black hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              href={status === "authenticated" ? "/account" : "/login"}
              onClick={() => setMobileMenuOpen(false)}
              aria-label={status === "authenticated" ? "Account" : "Sign in"}
              className="inline-flex items-center gap-1.5 h-8 px-2 sm:h-9 sm:px-3.5 rounded-full border border-trl-black/10 bg-slate-50 hover:bg-trl-tealSoft text-trl-black text-xs font-semibold transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {status === "authenticated" ? "Account" : "Sign in"}
              </span>
            </Link>

            <CartTriggerButton className="relative h-8 px-2.5 sm:h-9 sm:px-3 rounded-full bg-trl-black hover:bg-trl-tealDark !text-white inline-flex items-center justify-center transition-colors cursor-pointer" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-700 hover:text-trl-black hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Floating Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-trl-black/10 bg-white/[0.97] backdrop-blur-xl shadow-2xl p-3 space-y-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 px-4 text-sm font-semibold rounded-xl transition-colors ${
                    active
                      ? "text-trl-tealDark bg-trl-tealSoft"
                      : "text-trl-black/85 hover:text-trl-black hover:bg-slate-100"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Below-Navbar Left-to-Right Research Ticker Strip */}
      <div
        aria-label="Laboratory standards ticker"
        className="relative z-30 mt-2.5 sm:mt-3.5 w-full trl-night-surface text-white border-y border-white/10 shadow-[0_6px_20px_-6px_rgba(10,25,48,0.35)] overflow-hidden font-ui"
      >
        <div className="flex items-stretch">
          {/* Scrolling Track (Left -> Right) */}
          <div className="flex-1 min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2.5%,black_97.5%,transparent)]">
            <div className="animate-marquee-reverse hover:[animation-play-state:paused] py-2 sm:py-2.5 items-center">
              {[0, 1].map((half) => (
                <div key={half} className="flex items-center shrink-0">
                  {[
                    { label: "≥99% HPLC Purity", accent: true },
                    { label: "ESI-MS Verified Lots", accent: false },
                    { label: "Batch-Level COAs", accent: false },
                    { label: "Same-Day US Dispatch", accent: true },
                    { label: "Vacuum-Sealed Lyophilized", accent: false },
                    { label: "Research Use Only", accent: false },
                  ].map((item, idx) => (
                    <React.Fragment key={`${half}-${idx}`}>
                      <span
                        className={`inline-flex items-center gap-2 px-4 sm:px-5 text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.02em] whitespace-nowrap ${
                          item.accent ? "text-trl-teal" : "text-white/95"
                        }`}
                      >
                        {item.accent && (
                          <span className="w-1.5 h-1.5 rounded-full bg-trl-teal shadow-[0_0_8px_rgba(46,230,184,0.85)]" />
                        )}
                        {item.label}
                      </span>
                      <span aria-hidden="true" className="text-white/25 text-xs select-none">
                        |
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Pinned Right Status / COA Link */}
          <Link
            href="/certificates"
            className="shrink-0 flex items-center gap-2 px-3.5 sm:px-5 bg-[#0a1930]/95 hover:bg-[#0f2647] border-l border-white/15 text-[11px] sm:text-xs font-semibold tracking-[0.02em] transition-colors whitespace-nowrap"
          >
            <span className="hidden md:inline text-white/60 font-medium">Lot Lookup</span>
            <span className="inline-flex items-center gap-1.5 text-trl-teal">
              <span className="w-1.5 h-1.5 rounded-full bg-trl-teal animate-pulse" />
              Verify COA &rsaquo;
            </span>
          </Link>
        </div>
      </div>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
