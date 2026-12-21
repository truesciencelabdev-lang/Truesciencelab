"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  HelpCircle,
  ExternalLink,
  User,
  ChevronDown,
  X,
  ArrowRight,
  ShieldCheck,
  Mail,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { FAQ_CATEGORIES } from "@/lib/faqHubData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

function renderParagraph(text: string, pIdx: number) {
  if (text.startsWith("<!--") && text.endsWith("-->")) {
    return <span key={pIdx} dangerouslySetInnerHTML={{ __html: text }} />;
  }

  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const linkText = match[1];
    const linkUrl = match[2];

    if (linkUrl.startsWith("http")) {
      parts.push(
        <a
          key={`${pIdx}-${match.index}`}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-trl-tealDark hover:text-trl-black underline underline-offset-4 decoration-trl-teal/60 font-semibold inline-flex items-center gap-0.5"
        >
          {linkText}
          <ExternalLink className="w-3 h-3 inline-block ml-0.5 opacity-70" />
        </a>
      );
    } else {
      parts.push(
        <Link
          key={`${pIdx}-${match.index}`}
          href={linkUrl}
          className="text-trl-tealDark hover:text-trl-black underline underline-offset-4 decoration-trl-teal/60 font-semibold"
        >
          {linkText}
        </Link>
      );
    }
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return (
    <p key={pIdx} className="text-xs sm:text-sm text-slate-600 leading-[1.75]">
      {parts}
    </p>
  );
}

export default function FaqHubClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "what-is-the-difference-between-a-research-peptide-supplier-and-a-clinical-peptide-provider": true,
    "do-you-offer-bulk-wholesale-or-discount-pricing": true,
    "how-long-does-shipping-take": true,
    "are-your-peptides-third-party-tested": true,
    "how-do-i-store-peptides-freezer-or-fridge-for-lyophilized-peptides": true,
    "do-you-offer-refunds-or-returns": true,
    "what-does-research-use-only-mean": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const heroRef = useRef<HTMLElement>(null);
  const heroHeadingRef = useRef<HTMLDivElement>(null);
  const heroDecorRef = useRef<HTMLDivElement>(null);

  // Pin the hero while the accordion sheet scrolls up over it, with the
  // heading and decor layers lagging behind at different rates (translateY only).
  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const trigger = ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "+=320",
          pin: true,
          pinSpacing: false,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(heroHeadingRef.current, { y: -self.progress * 50 });
            gsap.set(heroDecorRef.current, { y: -self.progress * 65 });
          },
        });

        return () => {
          trigger.kill();
          gsap.set(heroHeadingRef.current, { clearProps: "transform" });
          gsap.set(heroDecorRef.current, { clearProps: "transform" });
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_CATEGORIES;
    const query = searchQuery.toLowerCase();

    return FAQ_CATEGORIES.map((category) => {
      const matchingItems = category.items.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.plainAnswer.toLowerCase().includes(query)
      );
      return { ...category, items: matchingItems };
    }).filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  return (
    <div className="w-full font-sans bg-[#F8FAFC] text-trl-black">
      {/* ===================================================================== */}
      {/* 1. DARK ATMOSPHERIC HERO WITH FLANKING TSL VIALS & GLASS SEARCH       */}
      {/* ===================================================================== */}
      <section
        ref={heroRef}
        className="relative overflow-hidden -mt-[68px] sm:-mt-[84px] pt-[110px] sm:pt-[132px] pb-14 sm:pb-18 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, #3A8D94 0%, #1A4B5A 48%, #0D1F30 100%)",
        }}
      >
        <div ref={heroDecorRef} className="absolute inset-0 pointer-events-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[8%] w-80 h-80 rounded-full bg-trl-teal/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[6%] w-64 h-64 rounded-full bg-trl-sky/10 blur-[90px]"
          />

          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-4 xl:left-14 top-[58%] -translate-y-1/2 w-44 xl:w-52 h-56 xl:h-64 -rotate-12 opacity-80 drop-shadow-2xl"
          >
            <Image
              src="/assets/brand/tsl-retatrutide-vial.png"
              alt="True Science Lab Vial"
              fill
              priority
              sizes="208px"
              className="object-contain"
            />
          </div>

          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute right-4 xl:right-14 top-[58%] -translate-y-1/2 w-44 xl:w-52 h-56 xl:h-64 rotate-12 opacity-80 drop-shadow-2xl"
          >
            <Image
              src="/assets/brand/tsl-retatrutide-vial.png"
              alt=""
              fill
              priority
              sizes="208px"
              className="object-contain"
            />
          </div>
        </div>

        <div ref={heroHeadingRef} className="relative z-10 max-w-2xl mx-auto text-center space-y-5">
          <div className="flex justify-center">
            <Breadcrumbs
              theme="dark"
              items={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
            />
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm shadow-2xs text-xs font-semibold text-trl-teal">
            <span className="w-1.5 h-1.5 rounded-full bg-trl-teal" />
            Support Center
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-normal text-white leading-[1.05] tracking-[-0.03em]">
            Frequently Asked Questions
          </h1>

          <p className="text-sm sm:text-base text-white/70 max-w-lg mx-auto leading-relaxed">
            Answers on research peptide purity, Certificates of Analysis, shipping, storage, and compliance.
          </p>

          {/* Centered Glass Pill Search Input */}
          <div className="pt-2 max-w-md mx-auto">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-white/50 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search frequently asked questions"
                className="w-full pl-11 pr-10 py-3.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md focus:border-trl-teal/60 text-sm text-white placeholder:text-white/45 shadow-sm outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3.5 p-1 rounded-full hover:bg-white/10 text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Jump Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-trl-teal hover:text-trl-tealDark border border-white/15 backdrop-blur-sm text-xs font-semibold text-white/80 transition-colors"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. CATEGORIZED STANDALONE WHITE ACCORDION CARDS                       */}
      {/* ===================================================================== */}
      <section className="relative z-10 bg-[#F8FAFC] max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-white border border-trl-black/8 rounded-3xl p-8 shadow-2xs">
            <HelpCircle className="w-10 h-10 text-trl-tealDark mx-auto mb-3" />
            <h3 className="text-xl font-bold text-trl-black mb-2">
              No matching questions found
            </h3>
            <p className="text-slate-500 text-sm mb-5">
              Try searching with another keyword or browse all categories below.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-6 py-2.5 bg-trl-black hover:bg-trl-tealDark text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {filteredCategories.map((category) => (
              <section key={category.id} id={category.id} className="scroll-mt-24 space-y-5">
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-trl-black">
                    {category.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {category.intro}{" "}
                    <Link
                      href="/contact-us"
                      className="text-trl-tealDark underline underline-offset-4 hover:text-trl-black font-semibold"
                    >
                      Contact our team.
                    </Link>
                  </p>
                </div>

                <div className="space-y-3">
                  {category.items.map((item, itemIdx) => {
                    const isOpen = !!openItems[item.id];
                    const num = String(itemIdx + 1).padStart(2, "0");
                    return (
                      <div
                        key={item.id}
                        id={item.id}
                        className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                          isOpen
                            ? "bg-[#F4FBF9] border-trl-tealDark/30 shadow-[0_12px_28px_-16px_rgba(15,61,51,0.2)]"
                            : "bg-white border-trl-black/[0.08] hover:border-trl-tealDark/25 hover:bg-[#FAFCFC]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer select-none group"
                          aria-expanded={isOpen}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`font-ui text-[11px] font-semibold tracking-[0.06em] mt-0.5 shrink-0 transition-colors ${
                                isOpen ? "text-trl-tealDark" : "text-trl-muted/65 group-hover:text-trl-tealDark"
                              }`}
                            >
                              {num}
                            </span>
                            <span className="text-sm sm:text-[15px] font-bold text-trl-black group-hover:text-trl-tealDark leading-snug transition-colors">
                              {item.question}
                            </span>
                          </div>
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? "bg-trl-tealDark text-white"
                                : "bg-slate-100 text-trl-black group-hover:bg-trl-tealSoft group-hover:text-trl-tealDark"
                            }`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-5 sm:px-6 pl-12 sm:pl-14 pb-5 pt-0 space-y-3">
                            {item.paragraphs.map((p, pIdx) => renderParagraph(p, pIdx))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Reference Asset if present */}
                {category.asset && (
                  <div id={category.asset.id} className="scroll-mt-24 pt-2 space-y-3">
                    <h3 className="text-sm sm:text-base font-bold text-trl-black">
                      {category.asset.title}
                    </h3>

                    {category.asset.type === "stages" && category.asset.stages && (
                      <div className="bg-white border border-trl-black/8 rounded-2xl p-6 space-y-4 divide-y divide-slate-100 shadow-2xs">
                        {category.asset.stages.map((stage, idx) => (
                          <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                            <div className="font-bold text-trl-black text-sm mb-1">
                              {stage.label}
                            </div>
                            {stage.body ? renderParagraph(stage.body, idx) : null}
                          </div>
                        ))}
                      </div>
                    )}

                    {category.asset.type === "rows" && category.asset.rows && (
                      <div className="bg-white border border-trl-black/8 rounded-2xl p-6 space-y-4 divide-y divide-slate-100 shadow-2xs">
                        {category.asset.rows.map((row, idx) => (
                          <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                            <div className="font-bold text-trl-black text-sm mb-1">
                              {row.label}
                            </div>
                            {row.body ? renderParagraph(row.body, idx) : null}
                          </div>
                        ))}
                      </div>
                    )}

                    {category.asset.type === "timeline" && category.asset.timelineRows && (
                      <div className="space-y-4">
                        <div className="bg-white border border-trl-black/8 rounded-2xl p-6 space-y-6 divide-y divide-slate-100 shadow-2xs">
                          {category.asset.timelineRows.map((row, idx) => (
                            <div key={idx} className={idx > 0 ? "pt-6" : ""}>
                              <div className="font-bold text-trl-tealDark text-sm mb-3">
                                {row.label}
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs sm:text-sm">
                                <div className="md:col-span-1 text-slate-600">
                                  <span className="text-trl-black font-bold block mb-1">Date:</span>
                                  {row.date}
                                </div>
                                <div className="md:col-span-3 space-y-3">
                                  <div>
                                    <span className="text-trl-black font-bold block mb-1">Event:</span>
                                    <p className="text-slate-600 leading-relaxed">{row.event}</p>
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                                      <span className="text-emerald-800 font-bold block text-[11px] uppercase tracking-wider mb-1">
                                        What it changed:
                                      </span>
                                      <p className="text-emerald-900 text-xs leading-relaxed">
                                        {row.changed}
                                      </p>
                                    </div>
                                    <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                                      <span className="text-red-800 font-bold block text-[11px] uppercase tracking-wider mb-1">
                                        What it did NOT change:
                                      </span>
                                      <p className="text-red-900 text-xs leading-relaxed">
                                        {row.notChanged}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="text-xs text-slate-500">
                                    <span className="font-bold text-trl-black">Primary source: </span>
                                    {row.source}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        {category.asset.closingLine && (
                          <div className="bg-white border border-trl-black/8 rounded-xl p-4 text-xs text-slate-600 italic leading-relaxed">
                            {category.asset.closingLine}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* ===================================================================== */}
        {/* 3. "NEED SOMETHING NOT COVERED HERE?" ESCALATION CARD                 */}
        {/* ===================================================================== */}
        <div className="mt-16 rounded-3xl bg-white border border-trl-black/8 p-8 sm:p-10 text-center shadow-xs max-w-xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mx-auto">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-trl-black">
            Need something not covered here?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Can&apos;t find the answer you&apos;re looking for? Reach out to our laboratory support desk or browse our catalog.
          </p>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-trl-black hover:bg-trl-tealDark text-white text-xs font-semibold transition-colors"
            >
              <span>Contact Support</span>
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 hover:bg-trl-tealSoft text-trl-black text-xs font-semibold transition-colors"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Author Byline & RUO Notice */}
        <div className="mt-12 pt-8 border-t border-slate-200 space-y-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <User className="w-4 h-4 text-trl-tealDark" />
            <span>
              Written &amp; Curated by:{" "}
              <strong className="text-trl-black">True Science Lab Scientific Operations</strong>
            </span>
          </div>

          <div className="p-5 bg-white border border-trl-black/8 rounded-2xl space-y-1.5 shadow-2xs">
            <p className="text-trl-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-trl-tealDark" />
              <span>Research Use Only</span>
            </p>
            <p className="text-slate-600 text-xs leading-relaxed">
              Products supplied by True Science Lab are intended strictly for laboratory and in-vitro research by qualified professionals. They are not drugs, dietary supplements, or cosmetics, and are not intended for human or animal consumption.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
