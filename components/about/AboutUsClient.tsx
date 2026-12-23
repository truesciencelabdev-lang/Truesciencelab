"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowUpRight,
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

const TrlVial3D = dynamic(() => import("@/components/three/TrlVial3D"), {
  ssr: false,
});

const ABOUT_TABS = [
  {
    id: "mission",
    label: "Our Purpose",
    heading: "Who We Supply",
    paragraphs: [
      "True Science Lab is a US-based supplier of research compounds. We sell only to trained researchers, laboratory technicians and institutional buyers aged 21 or older, for in-vitro experiments, biochemical assays, receptor studies and analytical calibration.",
      "The shop exists to keep ordering simple: single vials or kits, independent testing by lot, and support that usually replies within one business day.",
    ],
  },
  {
    id: "vision",
    label: "Our Data",
    heading: "Lot Test Records",
    paragraphs: [
      "A purity figure means little without the lot it came from. Any researcher should be able to match the lot number on a vial to a published certificate and read both test results there.",
      "Published certificates are searchable without an account, by compound or lot number. If yours is missing, send us the vial's lot number.",
    ],
  },
  {
    id: "standards",
    label: "Our Testing",
    heading: "Checks Before Release",
    paragraphs: [
      "An outside laboratory runs RP-HPLC on a sample from each lot, against a ≥99.0% target, and ESI-MS to compare measured with expected mass.",
      "Each sealed glass vial has a crimp cap. Keep lyophilized vials in a laboratory freezer at -20°C, away from light and moisture.",
    ],
  },
] as const;

const STATS = [
  { icon: FlaskConical, value: "-20°C", label: "Vial Storage" },
  { icon: ShieldCheck, value: "1–3", label: "Dispatch Days" },
  { icon: Microscope, value: "≥99%", label: "HPLC Target" },
  { icon: Award, value: "100%", label: "Research Only" },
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
      {/* 1. Editorial Split Showcase Hero */}
      <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 bg-white border-b border-trl-black/8">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
          {/* Wayfinding Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
            <Link href="/" className="hover:text-trl-black transition-colors">
              True Science Lab
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-trl-black font-semibold">About Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Intro + CTA + Dark Teal Brand Card */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-trl-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-trl-black" />
                  <span>US-Based Supplier · Research Only</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.03] tracking-[-0.03em] text-trl-black">
                  True Science Lab.
                </h1>

                <p className="text-sm sm:text-[15px] leading-relaxed text-trl-muted max-w-md">
                  Research peptides for laboratories. Independent HPLC &amp; ESI-MS
                  testing covers a sample from each lot.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 rounded-lg bg-trl-black hover:bg-trl-tealDark text-white px-5 py-3 text-xs font-semibold transition-colors"
                  >
                    <span>View catalog</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Bottom-Left Dark Teal Brand Mark Card */}
              <div className="hidden sm:flex items-center justify-center rounded-[20px] bg-[#062C2B] w-60 h-36 shadow-[0_18px_40px_-18px_rgba(6,44,43,0.45)] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(20,184,166,0.22),transparent_65%)]"
                />
                <svg
                  viewBox="0 0 120 90"
                  className="w-20 h-16 relative z-10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M22 18C44 26 70 42 96 62C72 64 50 70 34 78C44 58 40 36 22 18Z"
                    fill="#14B8A6"
                    fillOpacity="0.9"
                  />
                  <path
                    d="M34 78C50 62 66 56 96 62C74 72 54 78 34 78Z"
                    fill="#0D9488"
                  />
                </svg>
              </div>
            </div>

            {/* Right Column: Featured Arch Vial Showcase + Caption */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-[24px] bg-[#EAE6E1] overflow-hidden flex items-end justify-center pt-8 px-6">
                {/* Dark Semi-Circular Arch Behind Vial */}
                <div
                  aria-hidden="true"
                  className="relative w-[88%] max-w-[540px] h-[76%] rounded-t-full overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#0C3D3B_0%,#062625_65%,#041A1A_100%)] flex items-start justify-center shadow-inner"
                >
                  <svg
                    viewBox="0 0 400 220"
                    className="w-full h-full overflow-visible pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="about-arch-text-path"
                        d="M 38,210 A 162,162 0 1,1 362,210 A 162,162 0 1,1 38,210"
                      />
                    </defs>
                    <g>
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 200 210"
                        to="360 200 210"
                        dur="28s"
                        repeatCount="indefinite"
                      />
                      <text
                        fill="#14B8A6"
                        fillOpacity="0.88"
                        fontSize="16"
                        fontWeight="700"
                        letterSpacing="5.5"
                      >
                        <textPath href="#about-arch-text-path" startOffset="0%">
                          HPLC • ESI-MS • ≥99% TARGET • RUO • HPLC • ESI-MS • ≥99% TARGET • RUO •
                        </textPath>
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Centered 3D GLOW 70 mg Vial Revolving Slowly in Front of Arch */}
                <div className="absolute inset-x-0 bottom-0 h-[90%] flex items-end justify-center">
                  <div className="relative w-[240px] sm:w-[290px] lg:w-[320px] h-full">
                    <TrlVial3D
                      compoundName="GLOW"
                      dosage="70 mg"
                      labelVariant="glow70"
                      autoRotateSpeed={0.32}
                      interactive
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>

              {/* Clean Caption Row Below Showcase */}
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 pt-3.5 px-1">
                <span className="font-display text-xl sm:text-2xl font-normal tracking-[-0.02em] text-trl-black">
                  GLOW 70 mg
                </span>
                <span className="text-xs sm:text-sm text-trl-muted">
                  Sealed glass vial · RP-HPLC &amp; ESI-MS by lot
                </span>
              </div>
            </div>
          </div>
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
                alt="Metal caliper and glass cuvette"
                fill
                sizes="(max-width: 1024px) 85vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Floating Purity Stat Badge */}
            <div className="absolute top-6 right-4 sm:right-8 z-20 bg-trl-black text-white rounded-2xl px-5 py-4 shadow-xl">
              <div className="font-sans font-extrabold text-2xl sm:text-3xl leading-none">≥99%</div>
              <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-trl-teal">
                HPLC Target
              </div>
            </div>

            {/* Secondary Overlapping Photo */}
            <div className="absolute bottom-0 right-0 z-10 w-[52%] aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#F8FAFC] shadow-xl bg-trl-tealSoft">
              <Image
                src="/assets/brand/tsl-retatrutide-vial.png"
                alt="Vial labeled Retatrutide 10 mg"
                fill
                sizes="(max-width: 1024px) 55vw, 25vw"
                className="object-contain p-3 mix-blend-multiply"
              />
            </div>
          </div>

          {/* Right Copy Column */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-bold uppercase tracking-[0.14em]">
              Laboratory Supply
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black leading-[1.08]">
              Research Compounds With Independent Lot Testing
            </h2>
            <p className="text-sm sm:text-[15px] text-trl-muted leading-relaxed">
              True Science Lab supplies research compounds to laboratories and institutional buyers. A third-party laboratory analyzes a sample from each lot before release: RP-HPLC for purity, ESI-MS for mass.
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-trl-black mb-3">
                Testing and Packing
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Independent HPLC Testing",
                  "ESI-MS Mass Check",
                  "Insulated Packaging",
                  "COA Lookup",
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
                <span>Browse Compounds</span>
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
              Our Approach
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black leading-[1.08]">
              How We Supply Laboratories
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
                alt="HPLC instrument with solvent bottles"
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
              Customer Feedback
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
              What Laboratory Buyers Report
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
            Quick Lab
            <br />
            Answers
          </>
        }
      />
      <Footer brandTitle="True Science Lab" giantText="TRUE SCIENCE LAB" />
    </div>
  );
}
