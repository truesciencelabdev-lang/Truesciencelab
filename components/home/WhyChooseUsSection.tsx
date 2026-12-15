"use client";

import React from "react";

const VALUE_PILLARS = [
  { icon: "plus", label: "Purity" },
  { icon: "circle", label: "Consistency" },
  { icon: "spark", label: "Traceability" },
  { icon: "square", label: "Precision" },
] as const;

const STAT_CARDS = [
  {
    metric: "≥99%",
    description: "Minimum HPLC-verified purity across every released peptide lot",
    bg: "#1C1410",
    border: "rgba(210, 180, 140, 0.22)",
    metricColor: "#D2B48C",
    descColor: "#CFC8C0",
    watermarkColor: "rgba(210, 180, 140, 0.08)",
  },
  {
    metric: "100%",
    description: "Batches shipped with a lot-matched Certificate of Analysis",
    bg: "#DDD3C4",
    border: "rgba(28, 20, 16, 0.1)",
    metricColor: "#1C1410",
    descColor: "#4A433D",
    watermarkColor: "rgba(28, 20, 16, 0.065)",
  },
  {
    metric: "50+",
    description: "US-synthesised research peptides and analytical compounds",
    bg: "#D2B48C",
    border: "rgba(28, 20, 16, 0.12)",
    metricColor: "#1C1410",
    descColor: "#2C221B",
    watermarkColor: "rgba(28, 20, 16, 0.075)",
  },
] as const;

function PillarIcon({ type }: { type: (typeof VALUE_PILLARS)[number]["icon"] }) {
  switch (type) {
    case "plus":
      return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M6 1.5V10.5M1.5 6H10.5" stroke="#0B162C" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "circle":
      return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="4.25" stroke="#0B162C" strokeWidth="1.35" />
        </svg>
      );
    case "spark":
      return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d="M6 1L7.3 4.7L11 6L7.3 7.3L6 11L4.7 7.3L1 6L4.7 4.7L6 1Z"
            fill="#0B162C"
          />
        </svg>
      );
    case "square":
      return (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" rx="1" stroke="#0B162C" strokeWidth="1.35" />
        </svg>
      );
  }
}

export default function WhyChooseUsSection() {
  return (
    <section
      id="sec-why-choose-us"
      data-motion-owner="true"
      style={{
        backgroundColor: "#FFFFFF",
        borderColor: "rgba(26, 23, 21, 0.1)",
      }}
      className="py-12 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 border-t overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Title, 4 Value Pillars, and Lab Verification Review */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-7 lg:gap-10">
          <div>
            <h2
              style={{ color: "#0B162C" }}
              className="font-sans font-medium text-3xl sm:text-5xl lg:text-[50px] leading-[1.02] tracking-[-0.02em]"
            >
              Why{" "}
              <br className="hidden lg:inline" />
              us
            </h2>

            <ul className="mt-5 lg:mt-8 grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2.5 lg:gap-0 lg:space-y-2.5 max-w-xs lg:max-w-none">
              {VALUE_PILLARS.map((pillar) => (
                <li
                  key={pillar.label}
                  style={{ color: "#0B162C" }}
                  className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium"
                >
                  <PillarIcon type={pillar.icon} />
                  <span>{pillar.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Researcher Rating Snippet */}
          <div className="max-w-md lg:max-w-[230px]">
            <div className="flex items-center gap-2 mb-2.5">
              <div className="flex items-center gap-0.5 text-[#D96B27] text-xs leading-none" aria-label="5 out of 5 stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <span style={{ color: "#0B162C" }} className="text-[11px] font-semibold">
                5.0 / 5
              </span>
            </div>

            <p style={{ color: "#4A433D" }} className="text-[11.5px] leading-[1.55]">
              Every Axiom One Research batch matched its published HPLC &amp; mass spectrometry report with consistent lyophilised quality.
            </p>

            <div className="mt-3">
              <span style={{ color: "#0B162C" }} className="block text-[11px] font-semibold">
                Dr. Sarah Mitchell
              </span>
              <span style={{ color: "#6E655D" }} className="block text-[10px]">
                Analytical Research Director
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Statement + 3 Stat Cards with Watermarks */}
        <div className="lg:col-span-9 flex flex-col justify-between gap-8 sm:gap-16">
          <p
            style={{ color: "#0B162C" }}
            className="text-lg sm:text-2xl lg:text-[28px] font-normal leading-[1.35] sm:leading-[1.32] tracking-[-0.015em] max-w-3xl lg:pl-12"
          >
            <span className="hidden lg:inline-block lg:w-14" aria-hidden="true" />
            We synthesise and verify research-grade peptides that not only meet ≥99% analytical purity but also deliver lot-to-lot reproducibility for serious laboratory work.
          </p>

          <div className="flex sm:grid sm:grid-cols-3 gap-3.5 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            {STAT_CARDS.map((card) => (
              <div
                key={card.metric}
                style={{
                  backgroundColor: card.bg,
                  borderColor: card.border,
                }}
                className="relative w-[72vw] max-w-[260px] sm:w-auto sm:max-w-none shrink-0 snap-center sm:snap-align-none rounded-[18px] border p-5 sm:p-7 min-h-[205px] sm:min-h-[280px] flex flex-col justify-between overflow-hidden shadow-[0_12px_32px_rgba(26,23,21,0.08)]"
              >
                {/* Faint Oversized Watermark Metric */}
                <span
                  aria-hidden="true"
                  style={{ color: card.watermarkColor }}
                  className="pointer-events-none select-none absolute -top-3 -right-2 text-[78px] sm:text-[90px] font-semibold tracking-tight leading-none"
                >
                  {card.metric}
                </span>

                {/* Foreground Metric */}
                <div
                  style={{ color: card.metricColor }}
                  className="relative z-10 mt-6 sm:mt-8 text-4xl sm:text-[42px] font-medium tracking-tight leading-none"
                >
                  {card.metric}
                </div>

                {/* Bottom Description */}
                <p
                  style={{ color: card.descColor }}
                  className="relative z-10 text-xs sm:text-[13px] leading-[1.55] max-w-[24ch] mt-8"
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
