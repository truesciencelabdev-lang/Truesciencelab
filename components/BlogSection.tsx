"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export interface BlogPostCardData {
  id: string | number;
  tag: string;
  date?: string;
  readTime?: string;
  title: string;
  excerpt?: string;
  image: string;
  slug: string;
  author?: string;
}

const DEFAULT_FEATURED_POST: BlogPostCardData = {
  id: "blog-post-1",
  tag: "Metabolic Research",
  date: "November 2026",
  readTime: "8 min read",
  title: "Mechanisms of GLP-1 & GIP Dual Receptor Agonism in Cellular Metabolic Research",
  excerpt:
    "An analytical review of incretin receptor co-agonism, examining how synergistic GLP-1 and GIP signaling pathways modulate cellular glucose kinetics and lipid turnover in vitro.",
  image: "/assets/heramino-blog-1.jpg",
  slug: "glp1-gip-dual-agonist-metabolic-mechanisms",
  author: "True Science Lab",
};

const DEFAULT_GRID_POSTS: BlogPostCardData[] = [
  {
    id: "blog-post-2",
    tag: "Synthesis",
    title: "Solid-Phase Peptide Synthesis & Analytical Quality Assurance",
    excerpt:
      "A technical deep dive into Fmoc/tBu solid-phase synthesis, reverse-phase HPLC verification, and mass spectrometry standards.",
    image: "/assets/heramino-blog-2.jpg",
    slug: "spps-peptide-synthesis-quality-assurance",
  },
  {
    id: "blog-post-3",
    tag: "Recovery",
    title: "BPC-157 & TB-500: Comparative Molecular Pathways",
    excerpt:
      "Comparing molecular signaling dynamics of BPC-157 and TB-500 in cellular tissue repair models.",
    image: "/assets/heramino-blog-3.jpg",
    slug: "bpc157-tb500-cellular-repair-pathways",
  },
  {
    id: "blog-post-4",
    tag: "Bioenergetics",
    title: "Retatrutide: Triple Receptor Agonism & Metabolic Flux",
    excerpt:
      "Evaluating triple receptor agonist kinetics and mitochondrial respiration in metabolic cell culture models.",
    image: "/assets/heramino-blog-4.jpg",
    slug: "retatrutide-triple-agonist-cellular-bioenergetics",
  },
];

function resolveBlogBanner(src: string | undefined, fallback: string): string {
  if (!src || src === "/placeholder-wide.svg" || /^\/blog-\d+\.jpg$/i.test(src)) {
    return fallback;
  }
  return src;
}

interface BlogSectionProps {
  posts?: BlogPostCardData[];
}

export default function BlogSection({ posts }: BlogSectionProps) {
  const featured =
    posts && posts.length > 0
      ? {
          ...DEFAULT_FEATURED_POST,
          ...posts[0],
          image: resolveBlogBanner(posts[0].image, DEFAULT_FEATURED_POST.image),
          author: "True Science Lab",
        }
      : DEFAULT_FEATURED_POST;

  const gridPosts =
    posts && posts.length > 1
      ? posts.slice(1, 4).map((p, idx) => {
          const fallbackPost = DEFAULT_GRID_POSTS[idx % DEFAULT_GRID_POSTS.length];
          return {
            ...fallbackPost,
            ...p,
            image: resolveBlogBanner(p.image, fallbackPost.image),
          };
        })
      : DEFAULT_GRID_POSTS;

  return (
    <section
      id="blog-section"
      style={{
        backgroundColor: "#FFFFFF",
        borderColor: "rgba(26, 23, 21, 0.1)",
      }}
      className="w-full py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 border-t"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Left-Aligned Editorial Header (Matching Reference) */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-12">
          <div
            style={{
              backgroundColor: "#EFEBE4",
              color: "#5C544D",
            }}
            className="inline-flex items-center px-3.5 py-1 rounded-md text-[11px] font-medium tracking-wide mb-4"
          >
            Blog
          </div>

          <h2
            style={{ color: "#0B0F0E" }}
            className="text-3xl sm:text-4xl lg:text-[44px] font-sans font-semibold tracking-[-0.02em] leading-[1.12] max-w-xl"
          >
            Research insights to move
            <br />
            science{" "}
            <span className="font-serif italic font-normal text-[#9A7B56]">
              faster
            </span>
          </h2>
        </div>

        {/* Top Featured Horizontal Card */}
        <Link
          href={`/blog/${featured.slug}`}
          style={{ borderColor: "rgba(26, 23, 21, 0.08)" }}
          className="group block w-full bg-white rounded-[18px] sm:rounded-[26px] border p-3 sm:p-5 shadow-[0_8px_30px_rgba(26,23,21,0.04)] hover:shadow-[0_14px_40px_rgba(26,23,21,0.08)] transition-all duration-300 mb-4 sm:mb-8"
        >
          <div className="grid grid-cols-12 gap-3.5 sm:gap-8 items-stretch">
            {/* Left Rounded Image */}
            <div className="col-span-5 relative w-full min-h-[120px] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[300px] rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#EFEBE4]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 42vw, 42vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Right Content */}
            <div className="col-span-7 py-0.5 sm:py-3 pr-1 sm:pr-4 flex flex-col justify-between">
              <div>
                <div
                  style={{ backgroundColor: "#F4F1EA", color: "#5C544D" }}
                  className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-md text-[9.5px] sm:text-[11px] font-medium mb-1.5 sm:mb-4"
                >
                  {featured.tag}
                </div>

                <h3
                  style={{ color: "#0B0F0E" }}
                  className="text-xs sm:text-2xl lg:text-[28px] font-sans font-semibold tracking-tight leading-snug mb-1.5 sm:mb-3 line-clamp-3 sm:line-clamp-none group-hover:opacity-75 transition-opacity"
                >
                  {featured.title}
                </h3>

                <p
                  style={{ color: "#6E655D" }}
                  className="hidden sm:block text-xs sm:text-sm leading-[1.65] max-w-xl line-clamp-3"
                >
                  {featured.excerpt}
                </p>
              </div>

              {/* Bottom Author & Date Row */}
              <div className="flex items-center justify-between gap-2 pt-2 sm:pt-6 mt-2 sm:mt-6">
                <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
                  <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full overflow-hidden bg-[#1C1410] flex items-center justify-center shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/icon.png"
                      alt="True Science Lab"
                      className="w-3 h-3 sm:w-4 sm:h-4 object-contain invert"
                    />
                  </div>
                  <span style={{ color: "#0B0F0E" }} className="text-[10px] sm:text-xs font-medium truncate">
                    {featured.author || "True Science Lab"}
                  </span>
                </div>

                <span style={{ color: "#6E655D" }} className="text-[9.5px] sm:text-xs font-normal shrink-0">
                  {featured.date || featured.readTime || "8 min read"}
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Bottom 3-Column Post Grid */}
        <div
          className={`grid ${
            gridPosts.length === 2 ? "grid-cols-2" : "grid-cols-3"
          } gap-2.5 sm:gap-6`}
        >
          {gridPosts.map((post) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.id}
              style={{ borderColor: "rgba(26, 23, 21, 0.08)" }}
              className="group bg-white rounded-[12px] sm:rounded-[22px] border p-2 sm:p-4 shadow-[0_6px_24px_rgba(26,23,21,0.035)] hover:shadow-[0_12px_32px_rgba(26,23,21,0.08)] transition-all duration-300 flex flex-col"
            >
              {/* Rounded Thumbnail */}
              <div className="relative w-full aspect-[16/10] rounded-[8px] sm:rounded-[14px] overflow-hidden bg-[#EFEBE4] shadow-[0_8px_20px_rgba(26,23,21,0.08)]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 33vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Tag & Title Below */}
              <div className="pt-2 sm:pt-4 pb-1 sm:pb-2 px-0.5 sm:px-1 flex flex-col items-start">
                <span
                  style={{ backgroundColor: "#F4F1EA", color: "#5C544D" }}
                  className="inline-flex items-center px-1.5 sm:px-2.5 py-0.5 rounded-md text-[8.5px] sm:text-[11px] font-medium mb-1.5 sm:mb-2.5 max-w-full truncate"
                >
                  {post.tag}
                </span>

                <h4
                  style={{ color: "#0B0F0E" }}
                  className="text-[11px] sm:text-base lg:text-[17px] font-semibold leading-snug tracking-tight line-clamp-3 sm:line-clamp-2 group-hover:opacity-75 transition-opacity"
                >
                  {post.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Centered Load More / All Articles Button */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <Link
            href="/blog"
            style={{ backgroundColor: "#1C1410", color: "#F5F1EB" }}
            className="px-7 py-3 rounded-xl text-xs font-semibold tracking-wide hover:bg-[#2A1F19] transition-colors shadow-[0_10px_25px_rgba(28,20,16,0.18)]"
          >
            Load More
          </Link>
        </div>
      </div>
    </section>
  );
}
