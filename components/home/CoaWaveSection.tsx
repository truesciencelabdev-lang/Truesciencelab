"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";

const WAVE_PATH =
  "M0,260 C120,285 200,300 290,300 C430,300 540,120 720,120 C900,120 1010,300 1150,300 C1240,300 1330,285 1440,260";

interface PathMetrics {
  total: number;
  len1: number;
  len2: number;
  len3: number;
}

const STEPS = [
  {
    num: "1",
    title: "ISOLATE",
    desc: "Compounds are produced and purified to a defined specification, so what's in the vial matches what's on the label.",
    Icon: ShieldCheck,
  },
  {
    num: "2",
    title: "VERIFY",
    desc: "Every batch is sent to an independent laboratory for identity and purity analysis. We don't grade our own work.",
    Icon: FileCheck2,
  },
  {
    num: "3",
    title: "RELEASE",
    desc: "Only batches that meet specification are released, each with its certificate of analysis and a unique batch ID.",
    Icon: CheckCircle2,
  },
] as const;

/**
 * Finds the arc length on an SVG path closest to a target X coordinate.
 */
function findLengthAtX(path: SVGPathElement, total: number, targetX: number): number {
  let bestLen = 0;
  let bestDiff = Infinity;
  const samples = 240;
  for (let i = 0; i <= samples; i++) {
    const l = (i / samples) * total;
    const pt = path.getPointAtLength(l);
    const diff = Math.abs(pt.x - targetX);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestLen = l;
    }
  }
  return bestLen;
}

export default function CoaWaveSection() {
  const trackRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const [metrics, setMetrics] = useState<PathMetrics>({
    total: 1600,
    len1: 295,
    len2: 775,
    len3: 1255,
  });
  const [scrollProg, setScrollProg] = useState(0);
  const [dotPos, setDotPos] = useState({ x: 288, y: 300 });
  const [drawLen, setDrawLen] = useState(295);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const len1 = findLengthAtX(path, total, 288);
    const len2 = findLengthAtX(path, total, 720);
    const len3 = findLengthAtX(path, total, 1152);
    setMetrics({ total, len1, len2, len3 });

    const p0 = path.getPointAtLength(len1);
    setDotPos({ x: p0.x, y: p0.y });
    setDrawLen(len1);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setScrollProg(clamped);

    const path = pathRef.current;
    if (!path) return;

    const currentLen =
      clamped <= 0.5
        ? metrics.len1 + (clamped / 0.5) * (metrics.len2 - metrics.len1)
        : metrics.len2 + ((clamped - 0.5) / 0.5) * (metrics.len3 - metrics.len2);

    const pt = path.getPointAtLength(currentLen);
    setDotPos({ x: pt.x, y: pt.y });
    setDrawLen(currentLen);
  });

  const activeStep = scrollProg < 0.35 ? 1 : scrollProg < 0.82 ? 2 : 3;
  const reached1 = true;
  const reached2 = scrollProg >= 0.42;
  const reached3 = scrollProg >= 0.9;

  return (
    <section
      id="sec8"
      ref={trackRef}
      data-motion-owner="true"
      style={{
        backgroundColor: "#FFFFFF",
        borderColor: "rgba(26, 23, 21, 0.1)",
      }}
      className="relative border-y lg:h-[260vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-20 sm:py-24 lg:py-16 overflow-x-clip">
        {/* Top Centered Heading */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 text-center mb-12 lg:mb-8">
          <h2
            style={{ color: "#0B162C" }}
            className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] max-w-xl mx-auto"
          >
            <span style={{ color: "#9A7B56" }}>Three Steps</span> Between Your
            <br />
            Lab &amp; Your Bench
          </h2>
          {/* Desktop Scroll Step Indicator */}
          <div className="hidden lg:inline-flex items-center gap-3 mt-5 px-4 py-1.5 rounded-full border border-[#0B162C]/10 bg-white/70 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C544D]">
            <span style={{ color: "#9A7B56" }}>0{activeStep} / 03</span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span style={{ color: "#0B162C" }}>{STEPS[activeStep - 1].title}</span>
          </div>
        </div>

        {/* Desktop Sine-Wave Timeline (lg+) */}
        <div className="hidden lg:block relative w-full max-w-[1440px] mx-auto h-[420px]">
          {/* Full-Width Flowing Wave Curve */}
          <svg
            viewBox="0 0 1440 420"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* Base Muted Wave */}
            <path
              ref={pathRef}
              d={WAVE_PATH}
              stroke="#8C7B68"
              strokeOpacity={0.28}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Scroll-Driven Active Wave Progress */}
            <path
              d={WAVE_PATH}
              stroke="#9A7B56"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray={metrics.total}
              strokeDashoffset={Math.max(0, metrics.total - drawLen)}
            />
            {/* Glowing Traveler Orb Moving Along the Curve */}
            <g transform={`translate(${dotPos.x}, ${dotPos.y})`}>
              <circle r="16" fill="rgba(154, 123, 86, 0.2)" />
              <circle r="8" fill="#FFFFFF" stroke="#9A7B56" strokeWidth="2.5" />
              <circle r="3.5" fill="#1C1410" />
            </g>
          </svg>

          {/* Step 1: ISOLATE (Above Left Trough) */}
          <div
            className={`absolute left-[8%] xl:left-[10%] top-[68px] w-[280px] transition-opacity duration-500 ${
              reached1 ? "opacity-100" : "opacity-40"
            }`}
          >
            <div className="relative flex items-baseline gap-3 mb-2">
              <span
                style={{ color: activeStep === 1 ? "#9A7B56" : "#0B162C" }}
                className="text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300"
              >
                ISOLATE
              </span>
              <span
                aria-hidden="true"
                style={{
                  color: activeStep === 1 ? "rgba(154, 123, 86, 0.65)" : "rgba(26, 23, 21, 0.35)",
                  maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.12) 100%)",
                  WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.12) 100%)",
                }}
                className="text-6xl font-light leading-none -mb-3 select-none transition-colors duration-300"
              >
                1
              </span>
            </div>
            <p style={{ color: "#5C544D" }} className="text-xs leading-[1.6] max-w-[240px]">
              {STEPS[0].desc}
            </p>
          </div>

          {/* Step 1 Node on Left Trough */}
          <div
            style={{
              borderColor: activeStep === 1 ? "#9A7B56" : "rgba(26, 23, 21, 0.14)",
              backgroundColor: activeStep === 1 ? "#1C1410" : "#FFFFFF",
            }}
            className={`absolute left-[20%] top-[300px] -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border shadow-[0_10px_28px_rgba(26,23,21,0.14)] flex items-center justify-center transition-all duration-300 ${
              activeStep === 1 ? "scale-110 ring-4 ring-[#9A7B56]/25" : "scale-100"
            }`}
          >
            <ShieldCheck
              style={{ color: activeStep === 1 ? "#F5F1EB" : "#1C1410" }}
              className="w-5 h-5 stroke-[1.6] transition-colors duration-300"
            />
          </div>

          {/* Step 2 Node on Center Crest */}
          <div
            style={{
              borderColor: activeStep === 2 ? "#9A7B56" : reached2 ? "#1C1410" : "rgba(26, 23, 21, 0.12)",
              backgroundColor: activeStep === 2 ? "#1C1410" : "#FFFFFF",
            }}
            className={`absolute left-1/2 top-[120px] -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border shadow-[0_10px_28px_rgba(26,23,21,0.14)] flex items-center justify-center transition-all duration-300 ${
              activeStep === 2 ? "scale-110 ring-4 ring-[#9A7B56]/25" : reached2 ? "scale-100" : "scale-95 opacity-70"
            }`}
          >
            <FileCheck2
              style={{ color: activeStep === 2 ? "#F5F1EB" : "#1C1410" }}
              className="w-5 h-5 stroke-[1.6] transition-colors duration-300"
            />
          </div>

          {/* Step 2: VERIFY (Below Center Crest) */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-[185px] w-[280px] transition-opacity duration-500 ${
              reached2 ? "opacity-100" : "opacity-40"
            }`}
          >
            <div className="relative flex items-baseline gap-3 mb-2">
              <span
                style={{ color: activeStep === 2 ? "#9A7B56" : "#0B162C" }}
                className="text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300"
              >
                VERIFY
              </span>
              <span
                aria-hidden="true"
                style={{
                  color: activeStep === 2 ? "rgba(154, 123, 86, 0.65)" : "rgba(26, 23, 21, 0.35)",
                  maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.12) 100%)",
                  WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.12) 100%)",
                }}
                className="text-6xl font-light leading-none -mb-3 select-none transition-colors duration-300"
              >
                2
              </span>
            </div>
            <p style={{ color: "#5C544D" }} className="text-xs leading-[1.6] max-w-[250px]">
              {STEPS[1].desc}
            </p>
          </div>

          {/* Step 3: RELEASE (Above Right Trough) */}
          <div
            className={`absolute right-[8%] xl:right-[10%] top-[68px] w-[280px] transition-opacity duration-500 ${
              reached3 ? "opacity-100" : "opacity-40"
            }`}
          >
            <div className="relative flex items-baseline gap-3 mb-2">
              <span
                style={{ color: activeStep === 3 ? "#9A7B56" : "#0B162C" }}
                className="text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300"
              >
                RELEASE
              </span>
              <span
                aria-hidden="true"
                style={{
                  color: activeStep === 3 ? "rgba(154, 123, 86, 0.65)" : "rgba(26, 23, 21, 0.35)",
                  maskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.12) 100%)",
                  WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.12) 100%)",
                }}
                className="text-6xl font-light leading-none -mb-3 select-none transition-colors duration-300"
              >
                3
              </span>
            </div>
            <p style={{ color: "#5C544D" }} className="text-xs leading-[1.6] max-w-[250px]">
              {STEPS[2].desc}
            </p>
          </div>

          {/* Step 3 Node on Right Trough */}
          <div
            style={{
              borderColor: activeStep === 3 ? "#9A7B56" : "rgba(26, 23, 21, 0.12)",
              backgroundColor: activeStep === 3 ? "#1C1410" : "#FFFFFF",
            }}
            className={`absolute left-[80%] top-[300px] -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border shadow-[0_10px_28px_rgba(26,23,21,0.14)] flex items-center justify-center transition-all duration-300 ${
              activeStep === 3 ? "scale-110 ring-4 ring-[#9A7B56]/25" : "scale-95 opacity-70"
            }`}
          >
            <CheckCircle2
              style={{ color: activeStep === 3 ? "#F5F1EB" : "#1C1410" }}
              className="w-5 h-5 stroke-[1.6] transition-colors duration-300"
            />
          </div>
        </div>

        {/* Mobile / Tablet Stacked Steps (< lg) */}
        <div className="lg:hidden max-w-2xl mx-auto px-4 sm:px-6 grid grid-cols-1 gap-8 mb-12">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              style={{ borderColor: "rgba(26, 23, 21, 0.1)" }}
              className="flex items-start gap-4 p-5 rounded-2xl bg-white/80 border"
            >
              <div
                style={{ borderColor: "rgba(26, 23, 21, 0.1)" }}
                className="w-10 h-10 rounded-full bg-white border shadow-sm flex items-center justify-center shrink-0 mt-1"
              >
                <step.Icon style={{ color: "#1C1410" }} className="w-4 h-4 stroke-[1.6]" />
              </div>
              <div>
                <div className="flex items-baseline gap-2.5 mb-1">
                  <span style={{ color: "#0B162C" }} className="text-xs font-bold uppercase tracking-[0.14em]">
                    {step.title}
                  </span>
                  <span style={{ color: "#9A7B56" }} className="text-xl font-semibold">
                    0{step.num}
                  </span>
                </div>
                <p style={{ color: "#5C544D" }} className="text-xs leading-[1.65]">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Pill CTA */}
        <div className="mt-8 lg:mt-6 flex justify-center px-4">
          <Link
            href="/certificates"
            style={{ backgroundColor: "#1C1410", color: "#FFFFFF" }}
            className="inline-flex items-center gap-3 px-7 py-4 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] shadow-[0_14px_30px_rgba(28,20,16,0.18)] hover:opacity-90 transition-opacity group"
          >
            <span>READ THE TESTING STANDARD</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </section>
  );
}
