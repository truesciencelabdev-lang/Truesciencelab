"use client";

import { useEffect, useState } from "react";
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

        {/* Full-Screen Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto fixed inset-0 z-[60] bg-white lg:hidden flex flex-col">
            {/* Top Bar: Close · Brand · Cart */}
            <div className="flex items-center justify-between px-5 pt-6 pb-4 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 -ml-2 flex items-center justify-center text-trl-black/70 hover:text-trl-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="True Science Lab — Home"
                className="inline-flex items-center"
              >
                <TSLLogo variant="dark" />
              </Link>

              <CartTriggerButton className="w-9 h-9 -mr-2 flex items-center justify-center !text-trl-black/70 hover:!text-trl-black transition-colors" />
            </div>

            {/* Centered Nav Links */}
            <div className="flex-1 flex flex-col items-center justify-start gap-6 px-6 pt-8 overflow-y-auto">
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-ui inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] transition-colors ${
                      active ? "text-trl-tealDark" : "text-trl-black hover:text-trl-tealDark"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[9px] font-bold normal-case tracking-normal">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}

              <div className="pt-6 flex flex-col items-center gap-3">
                <Link
                  href={status === "authenticated" ? "/account" : "/login"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-trl-muted hover:text-trl-black transition-colors"
                >
                  {status === "authenticated" ? "Account" : "Log in"}
                </Link>
                {status !== "authenticated" && (
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-trl-muted hover:text-trl-black transition-colors"
                  >
                    Create account
                  </Link>
                )}
              </div>
            </div>

            {/* Bottom Search Bar */}
            <div className="px-5 pb-8 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl bg-slate-100 text-sm text-trl-muted"
              >
                <span>Search compounds</span>
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
