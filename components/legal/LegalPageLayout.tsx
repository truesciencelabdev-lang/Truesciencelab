"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, ShieldAlert } from "lucide-react";
import Footer from "@/components/Footer";

const LEGAL_TABS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
];

export default function LegalPageLayout({
  eyebrow,
  title,
  intro,
  lastUpdated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-white text-trl-black font-sans selection:bg-trl-teal/20 selection:text-trl-black overflow-x-clip">
      {/* ========================================================= */}
      {/* 1. OCEAN-TEAL TO NAVY HERO BAND (MATCHING HOMEPAGE THEME) */}
      {/* ========================================================= */}
      <section className="relative -mt-[86px] sm:-mt-[96px] pt-[126px] sm:pt-[148px] pb-14 sm:pb-18 px-4 sm:px-6 bg-[radial-gradient(ellipse_at_bottom_right,_#3A8D94_0%,_#1A4B5A_48%,_#0D1F30_100%)] text-white overflow-hidden">
        {/* Subtle Floating Transparent TSL Vial Accent */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute right-10 xl:right-20 bottom-2 w-28 xl:w-32 aspect-[466/940] rotate-[10deg] opacity-25 drop-shadow-2xl"
        >
          <Image
            src="/assets/brand/tsl-hero-vial-cutout-v2.png"
            alt=""
            fill
            sizes="128px"
            className="object-contain"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <span className="font-ui inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-[0.16em] text-trl-teal backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
            {eyebrow || "Legal & Compliance"}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-white tracking-[-0.025em] leading-[1.06]">
            {title}
          </h1>

          {lastUpdated && (
            <p className="text-xs sm:text-sm text-white/70 font-medium">
              Effective &amp; updated {lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. CLEAN PILL POLICY SWITCHER                             */}
      {/* ========================================================= */}
      <nav
        aria-label="Legal documents navigation"
        className="relative bg-white/95 border-b border-trl-black/[0.06] px-4 sm:px-6 py-3.5 overflow-x-auto no-scrollbar"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-start sm:justify-center gap-2">
          {LEGAL_TABS.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-trl-black text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ========================================================= */}
      {/* 3. PASTEL WASH BAND + CRISP TRL-CARD PROSE DOCUMENT       */}
      {/* ========================================================= */}
      <section className="trl-wash-band py-12 sm:py-16 pb-20 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-3xl lg:max-w-4xl mx-auto trl-card bg-white rounded-[28px] p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_-28px_rgba(10,25,48,0.16)]">
          {intro && (
            <p className="text-sm sm:text-base text-trl-muted leading-relaxed mb-9 pb-7 border-b border-trl-black/[0.07]">
              {intro}
            </p>
          )}

          <div className="prose max-w-none space-y-7 prose-headings:font-display prose-headings:font-semibold prose-headings:text-trl-black prose-headings:tracking-[-0.015em] prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-10 first:prose-h2:mt-0 prose-h2:mb-3 prose-h3:font-display prose-h3:text-base sm:prose-h3:text-lg prose-h3:font-semibold prose-h3:text-trl-black prose-p:text-slate-600 prose-p:leading-[1.78] prose-p:text-xs sm:prose-p:text-[14px] prose-li:text-slate-600 prose-li:text-xs sm:prose-li:text-[14px] prose-li:leading-[1.72] prose-strong:text-trl-black prose-strong:font-semibold prose-a:text-trl-tealDark prose-a:font-semibold prose-a:underline underline-offset-2 hover:prose-a:text-trl-black">
            {children}
          </div>

          {/* Midnight Navy Support & Compliance Callout */}
          <div className="mt-14 pt-8 border-t border-trl-black/[0.07]">
            <div className="trl-night-surface rounded-[22px] p-6 sm:p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-[0_18px_40px_-22px_rgba(10,25,48,0.4)]">
              <div className="space-y-1.5">
                <h4 className="font-display text-sm sm:text-base font-semibold text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-trl-teal shrink-0" />
                  <span>Documentation &amp; Compliance Desk</span>
                </h4>
                <p className="text-xs text-white/70 leading-relaxed max-w-md">
                  Need batch certificates, institutional account onboarding, or policy clarification?
                </p>
              </div>
              <Link
                href="/contact-us"
                className="trl-pill inline-flex items-center gap-2 bg-white hover:bg-trl-tealSoft text-trl-navy px-5 py-2.5 rounded-full text-xs font-semibold shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Reach Support</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer giantText="TRUE SCIENCE LAB" brandTitle="True Science Lab" scrollReveal={true} />
    </main>
  );
}
