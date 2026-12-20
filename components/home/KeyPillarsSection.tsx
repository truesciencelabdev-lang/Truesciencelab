"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface PillarItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  angleOffset: number;
  vialSrc: string;
  vialName: string;
  vialBadge: string;
}

const PILLARS: PillarItem[] = [
  {
    id: "science",
    label: "PEPTIDE SCIENCE",
    headline: "Peptides that\nperform",
    description:
      "Each True Science Lab compound is synthesized using automated solid-phase peptide synthesis (SPPS) in US laboratories for reproducible in-vitro and analytical results.",
    ctaLabel: "Shop Research Peptides",
    ctaHref: "/shop",
    angleOffset: 0,
    vialSrc: "/assets/brand/tsl-retatrutide-vial.jpg",
    vialName: "GLP-3RTA · 10 mg",
    vialBadge: "SPPS Synthesised",
  },
  {
    id: "purity",
    label: "PURITY & HPLC",
    headline: "Verified ≥99%\nevery lot",
    description:
      "Every batch undergoes independent reverse-phase HPLC and mass spectrometry verification before release — zero guesswork, zero unverified claims.",
    ctaLabel: "View Lab Certificates",
    ctaHref: "/certificates",
    angleOffset: 90,
    vialSrc: "/assets/brand/tsl-retatrutide-vial.jpg",
    vialName: "GLP-1TRZ · 10 mg",
    vialBadge: "≥99.4% HPLC Purity",
  },
  {
    id: "stability",
    label: "LYOPHILIZED STABILITY",
    headline: "Cold-chain\nvacuum sealed",
    description:
      "Lyophilized in sterile borosilicate glass vials under nitrogen and dispatched in thermal-insulated packaging at 2–8 °C to preserve sequence integrity.",
    ctaLabel: "Explore Catalog",
    ctaHref: "/shop",
    angleOffset: 180,
    vialSrc: "/assets/brand/tsl-retatrutide-vial.jpg",
    vialName: "BPC-157 · 10 mg",
    vialBadge: "2–8 °C Nitrogen-Sealed",
  },
  {
    id: "traceability",
    label: "LOT TRACEABILITY",
    headline: "Batch-matched\nCOA lookup",
    description:
      "Every vial carries a lot number directly traceable to its third-party analytical chromatogram and molecular weight confirmation PDF.",
    ctaLabel: "Lookup Batch COA",
    ctaHref: "/certificates",
    angleOffset: 270,
    vialSrc: "/assets/brand/tsl-retatrutide-vial.jpg",
    vialName: "TB-500 · 10 mg",
    vialBadge: "LC-MS + PDF COA",
  },
];

export default function KeyPillarsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PILLARS[activeIndex];

  // Scroll-linked subtle rotation of the outer precision dial
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const rawScrollRotate = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const smoothScrollRotate = useSpring(rawScrollRotate, { stiffness: 90, damping: 24 });

  return (
    <section
      ref={sectionRef}
      id="sec5"
      className="w-full py-20 sm:py-28 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#060B18] border-y border-[#0B162C]/10 overflow-hidden"
      aria-label="Key Pillars — Why researchers trust Axiom One Research"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Centered Section Header */}
        <div className="text-center max-w-xl mx-auto mb-14 sm:mb-20">
          <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[46px] font-normal text-white leading-[1.1] tracking-[-0.02em]">
            Formulated in the lab,
            <br />
            verified every batch
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#6E655D]">
            Why researchers trust Axiom One Research.
          </p>
        </div>

        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Active Pillar Copy + Interactive Selector List */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A7B56]">
                Key Pillars
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full"
              >
                <h3 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-white leading-[1.08] tracking-[-0.02em] whitespace-pre-line">
                  {current.headline}
                </h3>

                <p className="mt-4 text-xs sm:text-sm text-[#5E554D] leading-[1.65] max-w-sm">
                  {current.description}
                </p>

                <Link
                  href={current.ctaHref}
                  className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1C1410] hover:bg-[#2C1F18] text-[#F5F1EB] text-xs font-semibold tracking-wide transition-colors shadow-xs group"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* 4-Row Interactive Pillar Selector */}
            <div className="w-full mt-10 border-t border-[#0B162C]/12">
              {PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full py-3.5 border-b border-[#0B162C]/12 flex items-center gap-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#0B162C]"
                        : "text-[#9E958D] hover:text-[#0B162C]"
                    }`}
                  >
                    {isActive && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#9A7B56] shrink-0" />
                    )}
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Espresso & Champagne-Bronze Precision Orbital Vial Chamber */}
          <div className="lg:col-span-7 flex justify-center items-center">
            <div
              style={{
                background: "radial-gradient(circle at 50% 42%, #2F221A 0%, #19120E 65%, #0B162C 100%)",
                borderColor: "rgba(210, 180, 140, 0.25)",
                boxShadow: "0 30px 70px rgba(14, 10, 8, 0.22), inset 0 0 60px rgba(210, 180, 140, 0.08)",
              }}
              className="relative w-[min(320px,calc(100vw-2rem))] sm:w-[440px] lg:w-[500px] aspect-square rounded-full border flex items-center justify-center overflow-hidden select-none"
            >
              {/* Soft Warm Champagne Spotlight Behind Center Vial */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle, rgba(210, 180, 140, 0.28) 0%, rgba(154, 123, 86, 0.08) 48%, rgba(14, 10, 8, 0) 74%)",
                }}
                className="absolute inset-[14%] rounded-full pointer-events-none"
              />

              {/* Rotating Precision Degree Ring */}
              <motion.div
                style={{ rotate: smoothScrollRotate }}
                className="absolute inset-5 sm:inset-7 rounded-full pointer-events-none"
              >
                <motion.div
                  animate={{ rotate: current.angleOffset }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full rounded-full border border-dashed border-[#D2B48C]/30"
                >
                  {/* 4 Cardinal Orbital Marker Dots */}
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#D2B48C] shadow-[0_0_12px_rgba(210,180,140,0.8)]" />
                  <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[#D2B48C]/40" />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#D2B48C]/40" />
                  <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[#D2B48C]/40" />
                </motion.div>
              </motion.div>

              {/* Inner Hairline Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-12 sm:inset-16 rounded-full border border-[#D2B48C]/15 pointer-events-none"
              />

              {/* Centerpiece Hero Vial (Switches smoothly per active pillar) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-[170px] sm:w-[220px] lg:w-[245px] aspect-[716/970] drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]"
                  >
                    <Image
                      src={current.vialSrc}
                      alt={`Axiom One Research ${current.vialName}`}
                      fill
                      sizes="(max-width: 640px) 170px, (max-width: 1024px) 220px, 245px"
                      className="object-contain"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Spec Pill Inside Dial */}
              <div
                style={{
                  backgroundColor: "rgba(28, 20, 16, 0.88)",
                  borderColor: "rgba(210, 180, 140, 0.32)",
                }}
                className="absolute bottom-6 sm:bottom-8 z-20 px-4 py-2 rounded-full border backdrop-blur-md flex items-center gap-2.5 shadow-lg"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#D2B48C] shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F1EB]">
                  {current.vialName}
                </span>
                <span className="text-[#D2B48C]/50">·</span>
                <span className="text-[10px] sm:text-[11px] font-medium text-[#D2B48C]">
                  {current.vialBadge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
