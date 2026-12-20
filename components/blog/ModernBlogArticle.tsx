"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  FlaskConical,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import type { BlogPost } from "@/lib/types/blog";
import { formatBlogDate, resolveBlogMediaUrl } from "@/lib/types/blog";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

interface ModernBlogArticleProps {
  post: BlogPost;
  allPosts: BlogPost[];
  slug: string;
}

export default function ModernBlogArticle({ post, allPosts, slug }: ModernBlogArticleProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [readProgress, setReadProgress] = useState<number>(0);

  const tocItems = useMemo(() => {
    const list: { id: string; label: string }[] = [];
    (post.structuredSections ?? []).forEach((sec) => {
      list.push({ id: sec.id, label: sec.heading });
    });
    if (post.limitations && post.limitations.length > 0) {
      list.push({ id: "section-limitations", label: "Research Scope & Limitations" });
    }
    if (post.conclusion) {
      list.push({ id: "section-conclusion", label: "Conclusion" });
    }
    list.push({ id: "section-ruo", label: "Research Use Only (RUO)" });
    if (post.faqs && post.faqs.length > 0) {
      list.push({ id: "section-faqs", label: "Frequently Asked Questions" });
    }
    if (post.references && post.references.length > 0) {
      list.push({ id: "section-references", label: "Scientific References" });
    }
    return list;
  }, [post]);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));

      const activationThreshold = Math.max(180, window.innerHeight * 0.36);
      for (let i = tocItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(tocItems[i].id);
        if (el && el.getBoundingClientRect().top <= activationThreshold) {
          setActiveSectionId(tocItems[i].id);
          return;
        }
      }
      if (tocItems[0]) setActiveSectionId(tocItems[0].id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const relatedPosts = useMemo(() => {
    const matching = allPosts.filter(
      (p) => (p.slug ?? p.id) !== slug && p.category?.toLowerCase() === post.category?.toLowerCase()
    );
    const fallbacks = allPosts.filter(
      (p) => (p.slug ?? p.id) !== slug && !matching.some((m) => m.id === p.id)
    );
    return [...matching, ...fallbacks].slice(0, 3);
  }, [allPosts, post.category, slug]);

  const imageUrl = resolveBlogMediaUrl(post.featuredImage) || "/assets/blogs/hplc-autosampler-carousel.jpg";
  const ruoText =
    post.ruoStatement ||
    "All compounds and analytical documentation provided by True Science Lab are supplied strictly for qualified in-vitro laboratory research and reference calibration only. Not for human, clinical, or veterinary use.";

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans">
      {/* Subtle Top Reading Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-trl-tealDark via-trl-teal to-trl-navy transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* =================================================================== */}
      {/* 1. SPLIT EDITORIAL HERO (PASTEL WASH + CLEAN PHOTO STAGE)           */}
      {/* =================================================================== */}
      <header className="trl-wash-page border-b border-trl-black/[0.06] pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Journal", href: "/blog" },
                { label: post.category || "Article" },
              ]}
            />
            <Link
              href="/blog"
              className="trl-pill inline-flex items-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-trl-black/10 px-4 py-1.5 text-xs font-semibold text-trl-black shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All technical briefs</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Title & Metadata */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {post.category && (
                  <span className="font-ui inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    {post.category}
                  </span>
                )}
                <span className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-trl-black/8 text-trl-muted text-xs font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  RUO Monograph
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[50px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black">
                {post.title}
              </h1>

              {(post.introScope || post.excerpt) && (
                <p className="text-[15px] sm:text-[17px] text-trl-muted leading-relaxed max-w-xl">
                  {post.introScope || post.excerpt}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-trl-muted">
                {post.publishedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-trl-tealDark" />
                    {formatBlogDate(post.publishedAt)}
                  </span>
                )}
                {post.readTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-trl-tealDark" />
                    {post.readTime}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical className="w-4 h-4 text-trl-tealDark" />
                  True Science Lab Editorial
                </span>
              </div>
            </div>

            {/* Right: Clean Uncluttered Photo Card */}
            <div className="lg:col-span-6">
              <div className="trl-card rounded-[28px] p-2.5 sm:p-3 bg-white">
                <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden bg-slate-100">
                  <img
                    src={imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =================================================================== */}
      {/* 2. MAIN ARTICLE + STICKY RIGHT RAIL                                 */}
      {/* =================================================================== */}
      <div className="max-w-[1392px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Article Content (8 cols) */}
          <article className="lg:col-span-8 space-y-8 min-w-0">
            {/* Midnight-Navy Executive Brief (Short Answer + Key Takeaways) */}
            {(post.shortAnswer || (post.keyTakeaways && post.keyTakeaways.length > 0)) && (
              <section className="trl-night-surface rounded-[28px] p-6 sm:p-9 text-white space-y-6 shadow-[0_20px_50px_-24px_rgba(10,25,48,0.45)]">
                {post.shortAnswer && (
                  <div className="space-y-2.5">
                    <span className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-trl-teal">
                      <BookOpen className="w-3.5 h-3.5" />
                      Executive Summary
                    </span>
                    <p className="text-[15px] sm:text-[17px] text-white/90 leading-relaxed">
                      {post.shortAnswer}
                    </p>
                  </div>
                )}

                {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                  <div className="pt-5 border-t border-white/12 space-y-3">
                    <h2 className="font-ui text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
                      Key Takeaways
                    </h2>
                    <ul className="space-y-2.5">
                      {post.keyTakeaways.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] text-white/85 leading-relaxed">
                          <span className="mt-1 w-5 h-5 rounded-full bg-trl-teal/15 text-trl-teal inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[2.75]" />
                          </span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Structured Sections */}
            {(post.structuredSections ?? []).map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="trl-card rounded-[28px] p-6 sm:p-9 space-y-5 scroll-mt-28"
              >
                <div className="space-y-2 pb-4 border-b border-trl-black/[0.07]">
                  <span className="font-ui text-xs font-semibold uppercase tracking-[0.12em] text-trl-tealDark tabular-nums">
                    Section {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.025em] leading-[1.15] text-trl-black">
                    {section.heading}
                  </h2>
                </div>

                {section.content && (
                  <p className="text-[15px] sm:text-base text-trl-muted leading-[1.75]">
                    {section.content}
                  </p>
                )}

                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-6 pt-1">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="space-y-2">
                        <h3 className="font-sans text-lg sm:text-xl font-semibold text-trl-black">
                          {sub.heading}
                        </h3>
                        <p className="text-[15px] sm:text-base text-trl-muted leading-[1.75]">
                          {sub.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Research Scope & Limitations */}
            {post.limitations && post.limitations.length > 0 && (
              <section
                id="section-limitations"
                className="rounded-[24px] bg-[#F2F5FA] border border-trl-black/[0.07] p-6 sm:p-8 space-y-3 scroll-mt-28"
              >
                <div className="flex items-center gap-2 text-trl-black">
                  <AlertCircle className="w-4 h-4 text-trl-tealDark shrink-0" />
                  <h2 className="font-sans text-lg font-semibold">Research Scope &amp; Limitations</h2>
                </div>
                <ul className="space-y-2 pl-6 list-disc text-sm sm:text-[15px] text-trl-muted leading-relaxed">
                  {post.limitations.map((lim, idx) => (
                    <li key={idx}>{lim}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Conclusion */}
            {post.conclusion && (
              <section
                id="section-conclusion"
                className="trl-card rounded-[28px] p-6 sm:p-8 space-y-3 scroll-mt-28"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-trl-black">
                  Conclusion
                </h2>
                <p className="text-[15px] sm:text-base text-trl-muted leading-[1.75]">
                  {post.conclusion}
                </p>
              </section>
            )}

            {/* RUO Compliance Block */}
            <section
              id="section-ruo"
              className="rounded-[24px] bg-white border border-trl-black/10 p-6 sm:p-7 space-y-2 scroll-mt-28"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-trl-tealDark font-ui">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Research Use Only (RUO) Compliance</span>
              </div>
              <p className="text-sm text-trl-muted leading-relaxed">{ruoText}</p>
            </section>

            {/* Article FAQs */}
            {post.faqs && post.faqs.length > 0 && (
              <section id="section-faqs" className="pt-4 scroll-mt-28">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-normal tracking-[-0.03em] text-trl-black mb-6">
                  Frequently asked questions
                </h2>
                <div className="border-b border-trl-black/[0.09]">
                  {post.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="border-t border-trl-black/[0.09]">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer group"
                        >
                          <span className="font-sans text-base sm:text-[18px] font-semibold text-trl-black group-hover:text-trl-tealDark transition-colors">
                            {faq.question}
                          </span>
                          <span className="shrink-0 mt-1 text-trl-muted group-hover:text-trl-black">
                            {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                          </span>
                        </button>
                        {isOpen && (
                          <p className="pb-5 pr-8 text-[15px] sm:text-base text-trl-muted leading-relaxed">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Scientific References */}
            {post.references && post.references.length > 0 && (
              <section
                id="section-references"
                className="trl-card rounded-[24px] p-6 sm:p-7 space-y-3 scroll-mt-28"
              >
                <h2 className="font-sans text-lg font-semibold text-trl-black">
                  Primary Scientific References
                </h2>
                <ol className="space-y-2 pl-5 list-decimal text-sm text-trl-muted leading-relaxed">
                  {post.references.map((ref, idx) => (
                    <li key={idx}>
                      <span>{ref.citationText}</span>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-2 inline-flex items-center gap-1 text-trl-tealDark hover:underline font-medium"
                        >
                          <span>Source</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Optional Next Read Link */}
            {post.nextRead && (
              <div className="pt-2">
                <Link
                  href={`/blog/${post.nextRead.slug}`}
                  className="trl-card rounded-[24px] p-6 flex items-center justify-between gap-4 hover:-translate-y-0.5 transition-all"
                >
                  <div>
                    <span className="font-ui text-xs font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                      Next Brief
                    </span>
                    <p className="mt-1 font-sans text-lg font-semibold text-trl-black">
                      {post.nextRead.title}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-trl-black shrink-0" />
                </Link>
              </div>
            )}
          </article>

          {/* RIGHT: Sticky Table of Contents & TRL Actions (4 cols) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            {tocItems.length > 0 && (
              <div className="trl-card rounded-[24px] p-6 space-y-4">
                <span className="font-ui block text-xs font-semibold uppercase tracking-[0.12em] text-trl-muted">
                  On This Page
                </span>
                <nav aria-label="Article table of contents" className="space-y-1.5">
                  {tocItems.map((item, idx) => {
                    const active = activeSectionId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left px-3.5 py-2 rounded-xl text-[13.5px] transition-colors flex items-start gap-2.5 cursor-pointer ${
                          active
                            ? "bg-trl-tealSoft/85 text-trl-tealDark font-semibold"
                            : "text-trl-muted hover:text-trl-black hover:bg-slate-50"
                        }`}
                      >
                        <span className="font-ui text-[11px] mt-0.5 opacity-65 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-snug">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            <div className="trl-wash-x rounded-[24px] p-6 border border-trl-black/[0.06] space-y-4">
              <span className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                TSL Verification
              </span>
              <h3 className="font-display text-2xl font-normal tracking-[-0.025em] text-trl-black leading-tight">
                Inspect batch COAs &amp; research compounds.
              </h3>
              <p className="text-sm text-trl-muted leading-relaxed">
                Verify lot-level RP-HPLC and ESI-MS reports or browse our full lyophilized catalog.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <Link
                  href="/certificates"
                  className="trl-pill w-full inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-5 py-3 text-sm font-semibold"
                >
                  <span>Open COA Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop"
                  className="trl-pill w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft/60 border border-trl-black/10 text-trl-black px-5 py-3 text-sm font-semibold"
                >
                  <span>Browse Catalog</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 3. RELATED TECHNICAL BRIEFS                                         */}
      {/* =================================================================== */}
      {relatedPosts.length > 0 && (
        <section className="max-w-[1392px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 pt-6 border-t border-trl-black/[0.06]">
          <div className="flex items-end justify-between gap-4 mb-8 pt-6">
            <div>
              <span className="font-ui text-xs font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Continue Reading
              </span>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-trl-black">
                Related research briefs
              </h2>
            </div>
            <Link
              href="/blog"
              className="trl-pill inline-flex items-center gap-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 px-5 py-2.5 text-xs font-semibold text-trl-black"
            >
              <span>All briefs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug ?? rel.id}`}
                className="group trl-card rounded-[24px] overflow-hidden flex flex-col hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={resolveBlogMediaUrl(rel.featuredImage) || "/assets/blogs/hplc-autosampler-carousel.jpg"}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-trl-muted">
                      <span className="font-ui font-semibold text-trl-tealDark">{rel.category}</span>
                      {rel.readTime && <span>· {rel.readTime}</span>}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-trl-black leading-snug line-clamp-2 group-hover:text-trl-tealDark transition-colors">
                      {rel.title}
                    </h3>
                    {rel.excerpt && (
                      <p className="text-sm text-trl-muted leading-relaxed line-clamp-2">
                        {rel.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="font-ui inline-flex items-center gap-1.5 text-xs font-semibold text-trl-black pt-1">
                    Read brief
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
