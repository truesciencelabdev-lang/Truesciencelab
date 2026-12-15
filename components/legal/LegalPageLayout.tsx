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
    <main className="min-h-screen bg-[#F8FAFC] text-trl-black font-sans selection:bg-trl-teal/20 selection:text-trl-black">
      {/* ========================================================= */}
      {/* 1. PASTEL MESH HERO WITH FLANKING TRL RESEARCH VIALS      */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden pt-28 sm:pt-32 pb-14 sm:pb-18 px-4 sm:px-6 text-center bg-[radial-gradient(ellipse_at_top_left,_rgba(46,230,184,0.16),_transparent_52%),radial-gradient(ellipse_at_top_right,_rgba(186,230,253,0.45),_transparent_52%),linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] border-b border-trl-black/8">
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-8 xl:left-16 top-1/2 -translate-y-1/2 w-40 xl:w-48 h-52 xl:h-60 -rotate-12 opacity-85 drop-shadow-lg"
        >
          <Image
            src="/assets/brand/trl-retatrutide-vial.png"
            alt="TRL Research Vial"
            fill
            sizes="192px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 w-40 xl:w-48 h-52 xl:h-60 rotate-12 opacity-85 drop-shadow-lg"
        >
          <Image
            src="/assets/brand/trl-retatrutide-vial.png"
            alt=""
            fill
            sizes="192px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-trl-black/10 shadow-2xs text-[11px] font-semibold uppercase tracking-[0.16em] text-trl-tealDark">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {eyebrow || "Legal & Compliance"}
          </span>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-trl-black tracking-[-0.03em] leading-[1.06]">
            {title}
          </h1>

          {lastUpdated && (
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Last updated on {lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. STICKY PILL POLICY SWITCHER                            */}
      {/* ========================================================= */}
      <nav
        aria-label="Legal documents navigation"
        className="sticky top-16 sm:top-[72px] z-20 bg-white/95 backdrop-blur-md border-b border-trl-black/8 px-4 sm:px-6 py-3 overflow-x-auto no-scrollbar"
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
      {/* 3. CLEAN WHITE PROSE CONTAINER                            */}
      {/* ========================================================= */}
      <section className="py-12 sm:py-16 pb-20 sm:pb-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-3xl lg:max-w-4xl mx-auto bg-white border border-trl-black/8 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xs">
          {intro && (
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-10 pb-8 border-b border-slate-100">
              {intro}
            </p>
          )}

          <div className="prose max-w-none space-y-7 prose-headings:font-sans prose-headings:font-extrabold prose-headings:text-trl-black prose-headings:tracking-tight prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:mt-10 first:prose-h2:mt-0 prose-h2:mb-3 prose-h3:font-sans prose-h3:text-base sm:prose-h3:text-lg prose-h3:font-bold prose-h3:text-trl-black prose-p:text-slate-600 prose-p:leading-[1.75] prose-p:text-xs sm:prose-p:text-sm prose-li:text-slate-600 prose-li:text-xs sm:prose-li:text-sm prose-li:leading-[1.7] prose-strong:text-trl-black prose-strong:font-semibold prose-a:text-trl-tealDark prose-a:font-semibold prose-a:underline underline-offset-2 hover:prose-a:text-trl-black">
            {children}
          </div>

          {/* Institutional Support Callout */}
          <div className="mt-14 pt-8 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50 rounded-2xl p-6 border border-trl-black/8">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-trl-black flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-trl-tealDark" />
                  <span>Compliance &amp; Laboratory Support Inquiries</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Questions regarding analytical documentation, COA verification, or institutional accounts?
                </p>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-trl-black hover:bg-trl-tealDark text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-colors shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer giantText="TRL RESEARCH" brandTitle="TRL Research" scrollReveal={true} />
    </main>
  );
}
