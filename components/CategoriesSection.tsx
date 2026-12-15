"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface CategoryCardData {
  id: string | number;
  name: string;
  slug: string;
  image: string;
}

export interface ResearchCategoryItem {
  number: string;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  pathway: string;
  slug: string;
  image: string;
  compounds: string[];
  purity: string;
  surfaceColor: string;
}

export const RESEARCH_CATEGORIES: ResearchCategoryItem[] = [
  {
    number: "01",
    titleTop: "GLP-1 &",
    titleBottom: "Metabolic",
    subtitle:
      "Incretin receptor agonists and triple-pathway metabolic peptides formulated for receptor binding and glucose-regulation studies.",
    pathway: "GLP-1 / GIP / Glucagon Axis",
    slug: "glp-1-metabolic-research-compounds",
    image: "/assets/categories/creative_01_glp1.webp",
    compounds: ["Semaglutide", "Tirzepatide", "Retatrutide"],
    purity: "≥99.4%",
    surfaceColor: "#141518",
  },
  {
    number: "02",
    titleTop: "Healing &",
    titleBottom: "Recovery",
    subtitle:
      "Synthetic tissue-repair and angiogenesis sequences engineered for cellular migration, tendon, and mucosal research models.",
    pathway: "Fibroblast & Collagen Repair",
    slug: "healing-recovery-research-compounds",
    image: "/assets/categories/creative_02_healing.webp",
    compounds: ["BPC-157", "TB-500", "KPV Peptide"],
    purity: "≥99.6%",
    surfaceColor: "#1D1F24",
  },
  {
    number: "03",
    titleTop: "Longevity &",
    titleBottom: "Anti-Aging",
    subtitle:
      "Mitochondrial-derived and pineal bioregulator peptides supporting telomerase, NAD+ salvage, and cellular senescence assays.",
    pathway: "FOXO3 & Telomerase Activation",
    slug: "longevity-anti-aging-research-compounds",
    image: "/assets/categories/creative_03_longevity.webp",
    compounds: ["MOTS-c", "Epithalon", "NAD+"],
    purity: "≥99.2%",
    surfaceColor: "#26282F",
  },
  {
    number: "04",
    titleTop: "Cognitive &",
    titleBottom: "Nootropic",
    subtitle:
      "Neurotrophic and anxiolytic heptapeptide sequences investigated for BDNF expression, synaptic plasticity, and neuroprotection.",
    pathway: "BDNF & Central Neurotransmission",
    slug: "cognitive-nootropic-research-compounds",
    image: "/assets/categories/creative_04_cognitive.webp",
    compounds: ["Semax", "Selank", "Noopept"],
    purity: "≥99.5%",
    surfaceColor: "#2F323A",
  },
  {
    number: "05",
    titleTop: "Growth Hormone",
    titleBottom: "Secretagogues",
    subtitle:
      "Selective ghrelin-mimetic and GHRH analogs designed for pulsatile pituitary stimulation and somatotropic axis research.",
    pathway: "GHRH & Ghrelin Receptor Axis",
    slug: "growth-hormone-secretagogue-research-compounds",
    image: "/assets/categories/creative_05_growth.webp",
    compounds: ["Ipamorelin", "CJC-1295", "Sermorelin"],
    purity: "≥99.3%",
    surfaceColor: "#383B45",
  },
  {
    number: "06",
    titleTop: "Sexual &",
    titleBottom: "Hormonal",
    subtitle:
      "Melanocortin receptor agonists and hypothalamic neuropeptides supporting neuroendocrine and reproductive signaling studies.",
    pathway: "Melanocortin MC3R / MC4R Axis",
    slug: "sexual-hormonal-research-compounds",
    image: "/assets/categories/creative_06_hormonal.webp",
    compounds: ["PT-141", "Kisspeptin-10", "Oxytocin"],
    purity: "≥99.1%",
    surfaceColor: "#414550",
  },
  {
    number: "07",
    titleTop: "Cosmetic &",
    titleBottom: "Dermal Matrix",
    subtitle:
      "Copper-chelated tripeptides and matrikine sequences studied for extracellular matrix remodeling and collagen synthesis.",
    pathway: "Dermal Matrixyl & Copper Tripeptide",
    slug: "cosmetic-skin-research-compounds",
    image: "/assets/categories/creative_07_cosmetic.webp",
    compounds: ["GHK-Cu", "Matrixyl 3000", "Snap-8"],
    purity: "≥99.7%",
    surfaceColor: "#4A4E5B",
  },
  {
    number: "08",
    titleTop: "Metered",
    titleBottom: "Nasal Sprays",
    subtitle:
      "Calibrated 0.1 mL intranasal aerosol formulations enabling rapid mucosal permeation and CNS-targeted research protocols.",
    pathway: "Mucosal & Blood-Brain Permeation",
    slug: "nasal-sprays",
    image: "/assets/categories/creative_08_nasal.webp",
    compounds: ["Semaglutide Spray", "Semax Spray", "Selank Spray"],
    purity: "≥99.3%",
    surfaceColor: "#535765",
  },
];

interface CategoriesSectionProps {
  categories?: CategoryCardData[];
}

export default function CategoriesSection({ categories: _unused }: CategoriesSectionProps) {
  return (
    <div className="w-full">
      {/* Editorial Intro Header (Matching Reference Video 00:00) */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
        <div className="max-w-3xl">
          <span
            style={{ color: "#64748B" }}
            className="block text-[11px] font-semibold uppercase tracking-[0.18em] mb-3"
          >
            Research Categories
          </span>
          <h2
            style={{ color: "#0D1E36" }}
            className="font-serif font-normal text-3xl sm:text-5xl lg:text-[52px] leading-[1.08] tracking-[-0.02em]"
          >
            Explore{" "}
            <span style={{ color: "#9C7843" }} className="italic">
              verified
            </span>{" "}
            peptide classes structured by receptor pathway and purity.
          </h2>
        </div>

        <Link
          href="/shop"
          style={{ backgroundColor: "#0D1E36", color: "#F7F4EE" }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-90 transition-opacity shrink-0 self-start lg:self-end group"
        >
          <span>All Research Peptides</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Sticky Vertical Stacking Cards (Matching Reference Video 00:01 - 00:05) */}
      <div className="relative flex flex-col gap-6 sm:gap-8 pb-6">
        {RESEARCH_CATEGORIES.map((cat, idx) => (
          <div
            key={cat.number}
            style={{
              top: `calc(104px + ${idx * 10}px)`,
              zIndex: idx + 1,
              backgroundColor: cat.surfaceColor,
              borderColor: "rgba(200, 168, 120, 0.22)",
              boxShadow: "0 -12px 36px rgba(9, 20, 38, 0.28)",
            }}
            className="sticky w-full rounded-[26px] sm:rounded-[34px] border p-6 sm:p-10 md:p-12 text-[#F7F4EE] min-h-[300px] sm:min-h-[350px] flex flex-col justify-between transition-transform duration-300"
          >
            {/* Top Row: Large Two-Tone Title + Index & Purity */}
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-opensans font-light text-3xl sm:text-5xl lg:text-[56px] leading-[1.04] tracking-[-0.02em]">
                <span style={{ color: "#F7F4EE" }} className="block">
                  {cat.titleTop}
                </span>
                <span style={{ color: "#C8A878" }} className="block">
                  {cat.titleBottom}
                </span>
              </h3>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    borderColor: "rgba(200, 168, 120, 0.3)",
                    color: "#E2C38E",
                  }}
                  className="px-3 py-1 rounded-full border text-[10px] sm:text-[11px] font-mono font-semibold tracking-wider"
                >
                  {cat.number} · {cat.purity}
                </span>
              </div>
            </div>

            {/* Bottom Content Group: Compound Tags + Asterisk Description */}
            <div className="mt-10 sm:mt-14 space-y-5">
              {/* Sub-Links / Compound Row (Matching Reference Video 00:02) */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
                {cat.compounds.map((compound) => (
                  <Link
                    key={compound}
                    href={`/shop?q=${encodeURIComponent(compound)}`}
                    style={{ color: "#E2E8F0" }}
                    className="hover:text-[#C8A878] transition-colors"
                  >
                    {compound}
                  </Link>
                ))}
                <Link
                  href={`/shop?category=${cat.slug}`}
                  style={{ color: "#C8A878" }}
                  className="inline-flex items-center gap-1 font-semibold underline decoration-[#C8A878]/50 underline-offset-4 hover:text-white transition-colors"
                >
                  <span>Explore Category</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Divider + Asterisk Icon & Description (Matching Reference Video 00:02 - 00:04) */}
              <div
                style={{ borderColor: "rgba(255, 255, 255, 0.12)" }}
                className="pt-4 border-t flex items-start gap-3.5 max-w-2xl"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 mt-0.5"
                >
                  <path
                    d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
                    stroke="#C8A878"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <p
                  style={{ color: "#CBD5E1" }}
                  className="text-xs sm:text-sm leading-[1.65] font-light"
                >
                  <strong style={{ color: "#F7F4EE" }} className="font-medium">
                    {cat.pathway}:
                  </strong>{" "}
                  {cat.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
