"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function InteractiveBrandChamber() {
  return (
    <section
      id="sec-brand-chamber"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 50%, #EFEFEF 50%)",
      }}
      className="relative w-full pt-24 sm:pt-28 pb-10 sm:pb-14 px-4 sm:px-6 md:px-12 lg:px-20 overflow-visible"
      aria-label="Axiom One Research Quality Verification and Catalog"
    >
      <div className="max-w-7xl mx-auto">
        <div
          style={{
            background: "linear-gradient(135deg, #1C1410 0%, #2C1F18 55%, #463226 100%)",
            borderColor: "rgba(210, 180, 140, 0.22)",
          }}
          className="relative rounded-[28px] sm:rounded-[36px] border shadow-[0_24px_60px_rgba(14,10,8,0.18)] px-6 sm:px-10 md:px-14 py-10 sm:py-12 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Ambient Champagne-Bronze Studio Glow behind the hand & vial */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 lg:left-[24%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(210, 180, 140, 0.36) 0%, rgba(168, 128, 86, 0.16) 45%, rgba(28, 20, 16, 0) 75%)",
            }}
          />

          {/* Left Column: Gloved Hand Holding Axiom One Research Vial breaking above top edge */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start items-end -mt-24 sm:-mt-28 lg:-mt-32 -mb-10 sm:-mb-12 md:-mb-14">
            <div className="relative w-[240px] sm:w-[350px] lg:w-[400px] aspect-[10/13] drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]">
              <Image
                src="/assets/heramino-gloved-hand-cutout-v4.png"
                alt="Gloved hand holding Axiom One Research Retatrutide 10 mg Verified Research Vial"
                fill
                unoptimized
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 350px, 400px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Right Column: Editorial Headline, Subcopy, and Dual Pill CTAs */}
          <div className="lg:col-span-7 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2
              style={{ color: "#F5F1EB" }}
              className="font-editorial-serif font-normal uppercase text-[26px] sm:text-4xl lg:text-[48px] leading-[1.05] tracking-[-0.01em]"
            >
              PURITY YOU CAN
              <br />
              MEASURE. VERIFIED
              <br />
              EVERY BATCH.
            </h2>

            <p
              style={{ color: "#CFC8C0" }}
              className="mt-4 text-xs sm:text-sm leading-relaxed max-w-md font-normal"
            >
              Browse the full catalog, check a certificate, or talk to our team before you buy.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Link
                href="/shop"
                style={{ backgroundColor: "#F5F1EB", color: "#1C1410" }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-white transition-colors shadow-sm"
              >
                BROWSE CATALOG
              </Link>

              <Link
                href="/certificates"
                style={{
                  borderColor: "rgba(210, 180, 140, 0.5)",
                  color: "#F5F1EB",
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border text-[11px] font-semibold uppercase tracking-[0.12em] hover:border-[#D2B48C] hover:bg-white/5 transition-colors"
              >
                VIEW LAB TESTS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
