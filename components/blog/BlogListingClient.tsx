"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  FlaskConical,
  Mail,
  Search,
  X,
} from "lucide-react";
import type { BlogPost } from "@/lib/types/blog";
import { formatBlogDate, resolveBlogMediaUrl } from "@/lib/types/blog";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

interface BlogListingClientProps {
  initialPosts: BlogPost[];
}

// Used only when a post's own featuredImage fails to resolve (e.g. a CMS post whose media
// reference is missing). Without this every such post fell back to the same hardcoded image,
// making every card look identical. Cycling through these keeps cards visually distinct until
// the post's own featured image is fixed in the CMS.
const FALLBACK_BLOG_IMAGES = [
  "/assets/blogs/hplc-autosampler-carousel.jpg",
  "/assets/blogs/pipette-lyophilized-rack.jpg",
  "/assets/blogs/microscope-assay-plate.jpg",
];

export default function BlogListingClient({ initialPosts }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subState, setSubState] = useState<"idle" | "loading" | "success" | "error">("idle");

  const categories = useMemo(() => {
    const set = new Set<string>();
    initialPosts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [initialPosts]);

  const featuredPost = initialPosts[0];
  const gridPool = initialPosts.slice(1);

  const filteredGridPosts = useMemo(() => {
    return gridPool.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" ||
        p.category?.toLowerCase() === selectedCategory.toLowerCase();
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        (p.excerpt && p.excerpt.toLowerCase().includes(query)) ||
        (p.category && p.category.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [gridPool, selectedCategory, searchQuery]);

  const visiblePosts = filteredGridPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredGridPosts.length;

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubState("loading");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubState("success");
      setNewsletterEmail("");
    } catch {
      setSubState("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-trl-black font-sans">
      {/* =================================================================== */}
      {/* 1. DARK EDITORIAL HERO (MATCHES HOMEPAGE/LOGIN SIGNATURE GRADIENT)  */}
      {/* =================================================================== */}
      <section
        className="relative -mt-[68px] sm:-mt-[84px] pt-[110px] sm:pt-[122px] pb-28 sm:pb-36 text-white overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, #3A8D94 0%, #1A4B5A 48%, #0D1F30 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-trl-teal/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[320px] rounded-full bg-trl-teal/10 blur-[120px]"
        />

        <div className="relative z-10 max-w-[1392px] mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <Breadcrumbs theme="dark" items={[{ label: "Home", href: "/" }, { label: "Research Journal" }]} />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="font-ui inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-trl-teal text-xs font-semibold uppercase tracking-[0.14em]">
                <FlaskConical className="w-3.5 h-3.5" />
                Articles for Lab Staff
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.03em] leading-[1.04] text-white">
                Peptide guides &amp;
                <br className="hidden sm:block" /> laboratory notes.
              </h1>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                How to read HPLC and mass spectrometry results, store and reconstitute lyophilized
                peptides, and plan repeatable in-vitro assays.
              </p>
            </div>

            {/* Glass Search Pill */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-white/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find articles..."
                aria-label="Find journal articles"
                className="w-full rounded-full bg-white/10 border border-white/15 backdrop-blur-md pl-10 pr-9 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-trl-teal/60 focus:bg-white/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Reset search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. FEATURED BRIEF — FLOATS UP OVER THE HERO SEAM                    */}
      {/* =================================================================== */}
      {featuredPost && (
        <section className="relative z-20 max-w-[1392px] mx-auto px-4 sm:px-6 -mt-20 sm:-mt-28 pb-4">
          <Link
            href={`/blog/${featuredPost.slug ?? featuredPost.id}`}
            className="group trl-card rounded-[28px] p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center hover:-translate-y-1 transition-all duration-300"
          >
            <div className="lg:col-span-6 relative aspect-[16/10] w-full rounded-[20px] overflow-hidden bg-slate-100">
              <Image
                src={resolveBlogMediaUrl(featuredPost.featuredImage) || FALLBACK_BLOG_IMAGES[0]}
                alt={featuredPost.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-trl-navy text-white text-[11px] font-semibold">
                  Latest Article
                </span>
                {featuredPost.category && (
                  <span className="font-ui px-3 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-semibold">
                    {featuredPost.category}
                  </span>
                )}
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-normal tracking-[-0.025em] leading-[1.12] text-trl-black group-hover:text-trl-tealDark transition-colors">
                {featuredPost.title}
              </h2>

              {featuredPost.excerpt && (
                <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs text-trl-muted pt-1">
                {featuredPost.publishedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-trl-tealDark" />
                    {formatBlogDate(featuredPost.publishedAt)}
                  </span>
                )}
                {featuredPost.readTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-trl-tealDark" />
                    {featuredPost.readTime}
                  </span>
                )}
              </div>

              <div className="pt-2">
                <span className="trl-pill inline-flex items-center gap-2 rounded-full bg-trl-black group-hover:bg-trl-navy text-white px-6 py-2.5 text-xs sm:text-sm font-semibold">
                  <span>Open brief</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* =================================================================== */}
      {/* 3. CATEGORY FILTER BAR + ARTICLE GRID                               */}
      {/* =================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 sm:pb-6 mb-6 sm:mb-8 border-b border-trl-black/[0.08]">
          <div className="flex flex-nowrap md:flex-wrap items-center gap-2 overflow-x-auto pb-1 md:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-ui shrink-0 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-trl-black text-white shadow-2xs"
                      : "bg-white border border-trl-black/10 text-trl-muted hover:text-trl-black hover:bg-trl-tealSoft/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-trl-muted">
            Listing <strong className="text-trl-black">{filteredGridPosts.length}</strong>{" "}
            {filteredGridPosts.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {filteredGridPosts.length === 0 ? (
          <div className="trl-card rounded-[24px] flex flex-col items-center justify-center text-center py-16 px-4">
            <FlaskConical className="w-10 h-10 text-trl-muted mb-3" strokeWidth={1.5} />
            <h3 className="font-display text-2xl font-normal text-trl-black mb-1.5">
              No articles found
            </h3>
            <p className="text-sm text-trl-muted max-w-sm mb-5">
              Try another search term or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="trl-pill rounded-full bg-trl-black hover:bg-trl-navy text-white px-5 py-2.5 text-xs font-semibold cursor-pointer"
            >
              Show all
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 md:gap-6">
              {visiblePosts.map((post, index) => {
                const postImageUrl =
                  resolveBlogMediaUrl(post.featuredImage) ||
                  FALLBACK_BLOG_IMAGES[(index + 1) % FALLBACK_BLOG_IMAGES.length];
                return (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug ?? post.id}`}
                    className="group trl-card rounded-2xl md:rounded-[24px] overflow-hidden flex flex-row md:flex-col items-stretch hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative w-28 sm:w-36 md:w-full shrink-0 md:aspect-[16/10] bg-slate-100 overflow-hidden">
                      <Image
                        src={postImageUrl}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 144px, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {post.category && (
                        <span className="hidden md:inline-flex font-ui absolute top-3 left-3 items-center px-2.5 py-1 rounded-full bg-trl-navy/90 backdrop-blur-sm text-white text-[10px] font-semibold">
                          {post.category}
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 sm:p-4 md:p-6 flex flex-col flex-1 justify-between space-y-2 md:space-y-3 min-w-0">
                      <div className="space-y-1 md:space-y-2">
                        <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] md:text-xs text-trl-muted truncate md:hidden">
                          {post.category && (
                            <span className="font-ui font-semibold text-trl-tealDark truncate">
                              {post.category}
                            </span>
                          )}
                          {post.readTime && <span className="shrink-0">· {post.readTime}</span>}
                        </div>
                        <h3 className="font-display text-base sm:text-lg md:text-xl font-normal tracking-[-0.02em] text-trl-black leading-snug line-clamp-2 group-hover:text-trl-tealDark transition-colors">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="hidden sm:line-clamp-2 text-xs md:text-sm text-trl-muted leading-relaxed">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-0.5 md:pt-2">
                        <span className="font-ui inline-flex items-center gap-1.5 text-[11px] md:text-xs font-semibold text-trl-black">
                          <span>Open brief</span>
                          <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                        {post.readTime && (
                          <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-trl-muted">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {hasMore && (
              <div className="text-center mt-12">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="trl-pill rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/50 px-7 py-3 text-sm font-semibold text-trl-black cursor-pointer"
                >
                  Show more briefs
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* =================================================================== */}
      {/* 4. LAB NOTICES EMAIL CAPTURE — DARK CLOSING BAND                    */}
      {/* =================================================================== */}
      <section className="max-w-[1392px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="trl-night-surface rounded-[28px] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-trl-teal/15 blur-[90px]"
          />
          <div className="relative lg:col-span-6 space-y-2">
            <span className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-trl-teal text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
              <Mail className="w-3 h-3" />
              Email List
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-normal tracking-[-0.03em] text-white">
              Batch news from True Science Lab
            </h2>
            <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed max-w-md">
              Occasional emails on new articles, published COAs and added catalog items.
            </p>
          </div>

          <div className="relative lg:col-span-6">
            {subState === "success" ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>You&apos;re on the list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:justify-end"
              >
                <div className="relative flex-1 sm:max-w-xs">
                  <Mail className="w-4 h-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Work email"
                    aria-label="Email address"
                    className="w-full rounded-full bg-white/10 border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-trl-teal/60 focus:bg-white/15 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={subState === "loading"}
                  className="trl-pill rounded-full bg-trl-teal hover:bg-white text-trl-tealDark px-6 py-3 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  {subState === "loading" ? "Sending..." : "Subscribe"}
                </button>
              </form>
            )}
            {subState === "error" && (
              <p className="relative mt-2 text-xs text-rose-300 lg:text-right">
                Your subscription did not go through. Try again soon.
              </p>
            )}
          </div>
        </div>
      </section>

      <FAQSection showMarqueeStrip={false} />
      <Footer />
    </div>
  );
}
