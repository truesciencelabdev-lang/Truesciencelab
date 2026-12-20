"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Star,
} from "lucide-react";
import Footer from "@/components/Footer";
import FAQSection, { type FAQItem } from "@/components/FAQSection";

const ABOUT_TABS = [
  {
    id: "mission",
    label: "Our Mission",
    heading: "Our Research Mission",
    paragraphs: [
      "True Science Lab exists to supply qualified laboratories and independent investigators with analytically verified peptides that meet strict purity and identity thresholds. Every compound is synthesized using automated solid-phase peptide synthesis (SPPS) and lyophilized under controlled cleanroom conditions.",
      "By pairing every batch with independent third-party RP-HPLC and ESI-MS Certificates of Analysis, we remove sourcing uncertainty so researchers can focus on reproducible experimental protocols.",
    ],
  },
  {
    id: "vision",
    label: "Our Vision",
    heading: "Our Scientific Vision",
    paragraphs: [
      "We envision a research supply standard where complete analytical transparency is the baseline, not the exception. Every vial that leaves our cold-storage facility carries lot-level traceability back to raw chromatographic integration and mass spectrometry curves.",
      "As metabolic, cellular, and neuropeptide research evolves, True Science Lab continues expanding its catalog with high-stability compounds engineered for modern in-vitro investigation.",
    ],
  },
  {
    id: "standards",
    label: "Our Standards",
    heading: "Our Analytical Standards",
    paragraphs: [
      "No lot is released without passing a minimum ≥99.0% chemical purity benchmark via reverse-phase HPLC and exact molecular weight confirmation via mass spectrometry.",
      "Finished vials are hermetically sealed in Type-1 borosilicate glass under inert gas, stored at -20°C, and dispatched with thermal protection to preserve sequence integrity.",
    ],
  },
] as const;

const STATS = [
  { icon: FlaskConical, value: "100+", label: "Peptides Researched" },
  { icon: ShieldCheck, value: "5,000+", label: "Batches Tested" },
  { icon: Microscope, value: "≥99%", label: "Average Purity" },
  { icon: Award, value: "100%", label: "COA Traceability" },
];

const TESTIMONIALS = [
  {
    quote:
      "Every lot we have ordered from True Science Lab arrived cold-chain intact with matching HPLC chromatograms and mass spec confirmation. Reproducibility across our receptor assays has been rock-solid.",
    author: "Verified Research Partner",
    role: "In-Vitro Assay Laboratory · Northeast US",
  },
  {
    quote:
      "Having batch-specific COAs directly verifiable online saves our procurement and compliance team hours on every order. Consistent purity and clean lyophilization across all vials.",
    author: "Verified Institutional Buyer",
    role: "Biochemical Procurement Team · West Coast US",
  },
];

interface AboutUsClientProps {
  faqs: FAQItem[];
}

export default function AboutUsClient({ faqs }: AboutUsClientProps) {
  const [activeTabId, setActiveTabId] = useState<(typeof ABOUT_TABS)[number]["id"]>("mission");
  const activeTab = ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-trl-black font-sans">
      {/* 1. Pastel Mesh Hero with Flanking TSL Vials */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 text-center bg-[radial-gradient(ellipse_at_top_left,_rgba(46,230,184,0.16),_transparent_52%),radial-gradient(ellipse_at_top_right,_rgba(186,230,253,0.45),_transparent_52%),linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] border-b border-trl-black/8">
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-4 xl:left-16 top-1/2 -translate-y-1/2 w-44 xl:w-52 h-56 xl:h-64 -rotate-12 opacity-90 drop-shadow-lg"
        >
          <Image
            src="/assets/brand/tsl-retatrutide-vial.png"
            alt="True Science Lab Vial"
            fill
            priority
            sizes="208px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute right-4 xl:right-16 top-1/2 -translate-y-1/2 w-44 xl:w-52 h-56 xl:h-64 rotate-12 opacity-90 drop-shadow-lg"
        >
          <Image
            src="/assets/brand/tsl-retatrutide-vial.png"
            alt=""
            fill
            priority
            sizes="208px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-trl-black transition-colors">
              True Science Lab
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-trl-black font-semibold">About Us</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-normal tracking-[-0.03em] text-trl-black leading-[1.05]">
            About True Science Lab
          </h1>

          <p className="text-sm sm:text-[15px] text-trl-muted max-w-xl mx-auto leading-relaxed">
            US-synthesized, third-party HPLC &amp; ESI-MS verified research peptides engineered for analytical precision and complete batch traceability.
          </p>
        </div>
      </section>

      {/* 2. Company About: Overlapping Dual-Image Collage + Standards */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Overlapping Collage */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16 pr-4 sm:pr-10">
            <div className="relative aspect-[4/3] w-[86%] rounded-3xl overflow-hidden border border-trl-black/8 shadow-md bg-white">
              <Image
                src="/assets/brand/tsl-contact-left.jpg"
                alt="True Science Lab laboratory bench"
                fill
                sizes="(max-width: 1024px) 85vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Floating Purity Stat Badge */}
            <div className="absolute top-6 right-4 sm:right-8 z-20 bg-trl-black text-white rounded-2xl px-5 py-4 shadow-xl">
              <div className="font-sans font-extrabold text-2xl sm:text-3xl leading-none">≥99%</div>
              <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-trl-teal">
                Verified Purity
              </div>
            </div>

            {/* Secondary Overlapping Photo */}
            <div className="absolute bottom-0 right-0 z-10 w-[52%] aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#F8FAFC] shadow-xl bg-trl-tealSoft">
              <Image
                src="/assets/brand/tsl-retatrutide-vial.png"
                alt="True Science Lab Retatrutide 10 mg vial"
                fill
                sizes="(max-width: 1024px) 55vw, 25vw"
                className="object-contain p-3 mix-blend-multiply"
              />
            </div>
          </div>

          {/* Right Copy Column */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-bold uppercase tracking-[0.14em]">
              Analytical Precision
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black leading-[1.08]">
              Advancing Peptide Research With Analytical Precision
            </h2>
            <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed">
              True Science Lab supplies US-synthesized, research-grade peptides engineered for consistency, molecular accuracy, and full batch traceability. Every vial is backed by independent RP-HPLC and ESI-MS verification before release.
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-trl-black mb-3">
                Core Laboratory Standards
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Third-Party HPLC Verified",
                  "ESI-MS Mass Confirmed",
                  "Cold-Chain Protected",
                  "Batch-Specific COAs",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-trl-black bg-white rounded-xl border border-trl-black/8 px-3.5 py-2.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-trl-black hover:bg-trl-tealDark text-white text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-full shadow-xs transition-colors"
              >
                <span>Explore Compounds</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stats Bento Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-trl-black/8 p-5 sm:p-6 shadow-2xs flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-full bg-trl-tealSoft text-trl-tealDark flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-trl-black leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 font-medium">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive Mission / Vision / Standards Tabs */}
      <section className="py-14 sm:py-20 bg-white border-y border-trl-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-trl-tealDark">
              Our Commitment
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black leading-[1.08]">
              Supporting Verified Laboratory Research
            </h2>

            {/* Interactive Tab Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {ABOUT_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? "bg-trl-black text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="text-xl font-bold text-trl-black">{activeTab.heading}</h3>
              {activeTab.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-trl-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-trl-black/8 shadow-sm bg-slate-100">
              <Image
                src="/assets/certificates/step-02-hplc-scan.jpg"
                alt="True Science Lab HPLC analytical instrumentation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trusted By Researchers (Testimonials) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-trl-tealDark">
              Researcher Experiences
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
              Trusted By Research Laboratories
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="rounded-3xl bg-white border border-trl-black/8 p-7 sm:p-8 shadow-2xs flex flex-col justify-between gap-6"
              >
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-sm font-bold text-trl-black">{t.author}</div>
                    <div className="text-[11px] text-slate-500">{t.role}</div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion & Footer */}
      <FAQSection
        faqs={faqs}
        showMarqueeStrip={false}
        title={
          <>
            Frequently Asked
            <br />
            Questions
          </>
        }
      />
      <Footer brandTitle="True Science Lab" giantText="TRUE SCIENCE LAB" />
    </div>
  );
}
