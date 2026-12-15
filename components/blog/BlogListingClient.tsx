"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, X, Calendar, Clock, FlaskConical, Check } from "lucide-react";
import type { BlogPost } from "@/lib/types/blog";
import { formatBlogDate, resolveBlogMediaUrl } from "@/lib/types/blog";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

interface BlogListingClientProps {
  initialPosts: BlogPost[];
}

export default function BlogListingClient({ initialPosts }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Extract distinct categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    initialPosts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [initialPosts]);

  // First post is featured
  const featuredPost = initialPosts[0];
  const gridPool = initialPosts.slice(1);

  // Filter gridPool by category and live search query (featured post is NEVER in the grid)
  const filteredGridPosts = useMemo(() => {
    return gridPool.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category?.toLowerCase() === selectedCategory.toLowerCase();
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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white font-sans">
      
      {/* =========================================================================
          HERO SECTION
          ========================================================================= */}
      <section className="relative pt-8 sm:pt-12 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 bg-[#0B0F0E] border-b border-white/10 overflow-hidden">
        
        <div className="relative max-w-7xl lg:max-w-[1380px] mx-auto">
          
          {/* Wayfinding Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Research Archive" },
            ]}
            className="mb-4"
          />

          {/* Bond-line kicker */}
          <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] uppercase text-[#2EE6B8] mb-4">
            <svg className="w-4 h-4 stroke-[#2EE6B8] fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="4" cy="12" r="2" fill="#2EE6B8" />
              <line x1="6" y1="12" x2="18" y2="12" />
              <circle cx="20" cy="12" r="2" fill="#2EE6B8" />
            </svg>
            <span>TRL Research Archive</span>
          </div>

          {/* Headline */}
          <h1 className="font-sans text-3xl sm:text-5xl lg:text-[56px] font-normal text-white tracking-tight leading-[1.08] mb-4 max-w-4xl">
            Peptide Science &amp; <span className="italic text-[#2EE6B8]">Research Protocols</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed mb-8 sm:mb-10 font-normal">
            Technical monographs on solid-phase peptide synthesis, class-B GPCR receptor kinetics, analytical HPLC standards, and laboratory stability protocols written by in-house research chemists.
          </p>

          {/* Wide Rounded Lab Photo */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[24/8] lg:aspect-[32/9] rounded-xl overflow-hidden border border-white/10 shadow-sm bg-[#0B0F0E] group">
            <Image
              src="/assets/brand/trl-retatrutide-vial.png"
              alt="TRL Research scholarly chemistry study desk and peptide research documentation"
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-[center_62%] group-hover:scale-101 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E]/60 via-transparent to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#0B0F0E]/90 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-white border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6B8]" />
                <span>Knowledge Base &bull; Peer-Reviewed Standards</span>
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex items-center justify-between text-white text-xs font-bold uppercase tracking-wider">
              <span className="hidden sm:inline-block px-3 py-1 rounded-[4px] bg-[#0B0F0E]/80 backdrop-blur-md border border-white/15">
                RUO Analytical Monographs
              </span>
              <span className="px-3 py-1 rounded-[4px] bg-[#0B0F0E]/80 backdrop-blur-md border border-white/15">
                Strictly Research Use Only
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          FEATURED LATEST ARTICLE CARD
          ========================================================================= */}
      {featuredPost && (
        <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#121917] border-b border-white/10">
          <div className="max-w-7xl lg:max-w-[1380px] mx-auto">
            
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#2EE6B8] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6B8]" />
              <span>Latest Research Feature</span>
            </div>

            <Link
              href={`/blog/${featuredPost.slug ?? featuredPost.id}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10 rounded-xl bg-white border border-white/10 shadow-2xs hover:shadow-md hover:border-[#0B0F0E]/35 transition-all duration-300"
            >
              <div className="lg:col-span-6 relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-lg overflow-hidden bg-stone-200">
                <img
                  src={resolveBlogMediaUrl(featuredPost.featuredImage) || "/blog-1.jpg"}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                {featuredPost.category && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] text-xs font-bold uppercase tracking-wider text-white bg-[#0B0F0E]">
                    <span>{featuredPost.category}</span>
                  </span>
                )}

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  {featuredPost.publishedAt && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatBlogDate(featuredPost.publishedAt)}
                    </span>
                  )}
                  {featuredPost.readTime && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                  )}
                </div>

                <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight group-hover:text-[#2EE6B8] transition-colors">
                  {featuredPost.title}
                </h2>

                {featuredPost.excerpt && (
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                )}

                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#2EE6B8] transition-colors">
                    <span>Read Full Research Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>

          </div>
        </section>
      )}

      {/* =========================================================================
          FILTER PILLS & LIVE SEARCH BAR
          ========================================================================= */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-[#121917]/95 border-b border-white/10 sticky top-16 sm:top-[72px] z-20 backdrop-blur-md">
        <div className="max-w-7xl lg:max-w-[1380px] mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(6);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] text-xs uppercase tracking-wider font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "bg-[#0B0F0E] text-white shadow-2xs"
                      : "bg-white text-gray-600 hover:text-trl-black border border-gray-200"
                  }`}
                >
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(6);
              }}
              placeholder="Search research monographs..."
              className="w-full pl-9 pr-8 py-2 rounded-[4px] bg-white border border-gray-200 focus:border-trl-teal text-xs sm:text-sm text-trl-black placeholder-slate-400 outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>
      </section>

      {/* =========================================================================
          3-COLUMN GRID OF POST CARDS
          ========================================================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#0B0F0E]">
        <div className="max-w-7xl lg:max-w-[1380px] mx-auto">
          
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/10">
            <h2 className="font-sans text-xl sm:text-2xl font-normal text-white">
              Research Monographs ({filteredGridPosts.length})
            </h2>
            {selectedCategory !== "All" && (
              <span className="text-xs font-bold text-[#2EE6B8]">
                Filtered by: {selectedCategory}
              </span>
            )}
          </div>

          {filteredGridPosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20 px-4 rounded-xl bg-[#121917] border border-dashed border-white/10">
              <FlaskConical className="w-10 h-10 text-slate-400 mb-3" strokeWidth={1.5} />
              <h3 className="font-sans text-xl text-white mb-1">
                No matching monographs found
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mb-4">
                No articles match your current search query &quot;{searchQuery}&quot; in {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 rounded-[4px] bg-[#0B0F0E] text-white text-xs font-bold uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {visiblePosts.map((post) => {
                  const postImageUrl = resolveBlogMediaUrl(post.featuredImage) || "/blog-1.jpg";
                  return (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug ?? post.id}`}
                      className="group flex flex-col p-5 sm:p-6 rounded-lg bg-[#121917] border border-white/10 shadow-2xs hover:shadow-md hover:border-[#0B0F0E]/35 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <div className="relative w-full aspect-[16/9] rounded-[4px] overflow-hidden mb-4 bg-stone-200">
                        <img
                          src={postImageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                        />
                        {post.category && (
                          <div className="absolute top-2.5 left-2.5 bg-[#0B0F0E]/90 backdrop-blur-md px-2.5 py-1 rounded-[4px] text-[10px] font-bold tracking-wider text-white uppercase">
                            {post.category}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex items-center gap-3 text-xs text-slate-400 mb-2.5">
                            {post.publishedAt && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatBlogDate(post.publishedAt)}
                              </span>
                            )}
                            {post.readTime && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {post.readTime}
                              </span>
                            )}
                          </div>

                          <h3 className="font-sans text-xl sm:text-[22px] font-normal text-white leading-snug group-hover:text-[#2EE6B8] transition-colors mb-2.5">
                            {post.title}
                          </h3>

                          {post.excerpt && (
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 mb-5 font-normal">
                              {post.excerpt}
                            </p>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#2EE6B8] transition-colors mt-auto pt-3 border-t border-white/10">
                          <span>Read Full Article</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {hasMore && (
                <div className="text-center mt-12 sm:mt-16">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-[4px] bg-[#0B0F0E] hover:bg-[#0F3D33] text-xs font-bold uppercase tracking-wider text-white shadow-2xs transition-all cursor-pointer"
                  >
                    <span>Load More Monographs</span>
                    <span className="text-xs text-[#2EE6B8]">
                      ({filteredGridPosts.length - visibleCount} remaining)
                    </span>
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </section>

      {/* =========================================================================
          NEWSLETTER CTA
          ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#121917] border-t border-white/10">
        <div className="max-w-4xl mx-auto rounded-xl bg-[#0B0F0E] text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-[0_18px_45px_rgba(7,20,43,0.16)]">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[4px] bg-white/10 border border-white/15 text-[#2EE6B8] text-xs uppercase tracking-wider font-bold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2EE6B8]" />
            <span>TRL Research Dispatch</span>
          </div>

          <h2 className="font-sans text-3xl sm:text-4xl font-normal text-white tracking-tight mb-3">
            Receive Peer-Reviewed Peptide Monographs
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            Subscribe to our scientific bulletin for in-depth syntheses analyses, HPLC purity benchmarks, and analytical protocols delivered directly to your inbox.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex items-center relative">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="researcher@institution.edu"
              required
              className="w-full pl-5 pr-28 py-3.5 rounded-[4px] bg-white border border-gray-200 text-xs sm:text-sm text-trl-black placeholder-slate-400 outline-none shadow-xs transition-all"
            />
            <button
              type="submit"
              className="absolute right-1.5 px-5 py-2 rounded-[4px] bg-[#2EE6B8] hover:bg-[#0F3D33] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>

          {newsletterSubscribed && (
            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-emerald-400 font-semibold">
              <Check className="w-4 h-4" />
              <span>Thank you. You have been added to the research dispatch.</span>
            </div>
          )}

          <p className="text-[11px] text-slate-400 mt-4">
            Strictly Research Use Only &bull; No marketing spam &bull; Unsubscribe anytime
          </p>
        </div>
      </section>

      {/* =========================================================================
          BLOG RESEARCH & METHODOLOGY FAQ SECTION
          ========================================================================= */}
      <FAQSection
        id="blog-faq"
        badgeText="Scientific & Literature FAQ"
        title={
          <>
            Research Inquiries & <br />
            Methodology
          </>
        }
        subtitle="Key scientific guidance regarding peptide analytical literature, HPLC chromatogram interpretation, and laboratory compliance standards."
        calloutTitle="Have a Specific Literature Question?"
        calloutText="Can't find the citation or synthesis protocol you need? Send an inquiry directly to our scientific writing and technical review team."
        calloutButtonText="Contact Science Team"
        calloutButtonLink="/contact-us"
      />

      {/* =========================================================================
          RUO FOOTER DISCLAIMER
          ========================================================================= */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-[#0B0F0E] border-t border-white/10">
        <div className="max-w-7xl lg:max-w-[1380px] mx-auto rounded-lg bg-[#121917] border border-white/10 p-5 sm:p-6 text-xs text-slate-300 leading-relaxed">
          <p>
            <strong className="text-white font-bold uppercase mr-1.5">
              Research Use Only (RUO) Notice:
            </strong>
            The educational materials, biochemical pathways, and analytical monographs published in the TRL Research Knowledge Base are prepared solely for qualified scientific researchers and academic institutions. Products referenced are designated strictly for in vitro laboratory research and are not approved for human or veterinary diagnostic or therapeutic applications.
          </p>
        </div>
      </section>

      {/* MASTER SITE FOOTER */}
      <Footer />

    </div>
  );
}