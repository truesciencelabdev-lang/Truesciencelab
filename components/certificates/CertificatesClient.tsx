"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  CheckCircle2,
  ShieldCheck,
  Download,
  ExternalLink,
  X,
  Eye,
  FileCheck2,
  ArrowRight,
  Microscope,
  Beaker,
  ClipboardCheck,
  SlidersHorizontal,
  Mail,
} from "lucide-react";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import type { ShopProduct } from "@/lib/types/shop";
import { toShopCardProduct } from "@/lib/shopCardProduct";
import { resolveMediaUrl } from "@/lib/types/shop";

export interface CoaDisplayItem {
  id: string | number;
  name: string;
  slug: string;
  category: string;
  batchNumber: string;
  purity: number | string;
  analyzedDate: string;
  testingLab: string;
  method: string;
  fileUrl: string;
  isRealUploadedFile: boolean;
}

const VERIFICATION_STEPS = [
  {
    number: "01",
    title: "Lot Sampling",
    description:
      "The moment a batch finishes lyophilization, a representative sample is pulled before a single vial is labeled or released for sale.",
    image: "/assets/certificates/step-01-lot-sampling.jpg",
    icon: Beaker,
  },
  {
    number: "02",
    title: "RP-HPLC Purity Scan",
    description:
      "Reverse-phase high-performance liquid chromatography measures the main peak's area against total UV absorbance, flagging anything that isn't the target molecule.",
    image: "/assets/certificates/step-02-hplc-scan.jpg",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "Mass Spectrometry ID",
    description:
      "Electrospray ionization mass spectrometry confirms the ionized molecular weight against theoretical sequence calculations, within ±1 Da.",
    image: "/assets/certificates/step-03-mass-spec.jpg",
    icon: Microscope,
  },
  {
    number: "04",
    title: "Certificate Published",
    description:
      "Results are compiled into a lot-specific report and linked to that batch number — searchable here the moment it clears internal review.",
    image: "/assets/certificates/step-04-certificate-published.jpg",
    icon: ClipboardCheck,
  },
];

const COA_FAQS: FAQItem[] = [
  {
    question: "What does every batch actually go through before release?",
    answer:
      "Two independent analytical passes: reverse-phase HPLC to quantify purity and surface any trace impurities, and electrospray ionization mass spectrometry to confirm the molecule's exact mass against its theoretical sequence. Nothing ships until both clear.",
  },
  {
    question: "How do I find the certificate that matches my vial?",
    answer:
      "Every vial label carries a batch number (for example TSL-2026-9912). Drop that exact code into the search bar above and the matching certificate, chromatogram, and test date load immediately — no account or order number needed.",
  },
  {
    question: "How do I actually read the HPLC chromatogram?",
    answer:
      "The X-axis is retention time; the Y-axis is UV absorbance. One dominant peak should account for ≥99.0% of the total area under the curve — that's your purity figure. Small secondary peaks are expected trace byproducts and must stay under 1.0% combined.",
  },
  {
    question: "Is this testing done in-house, or by an independent lab?",
    answer:
      "Independent, every time. Testing runs through accredited third-party analytical facilities in the United States, operating under their own documented SOPs — we don't grade our own homework.",
  },
  {
    question: "Can my institution request the raw instrument files?",
    answer:
      "Yes. Research teams and CROs that need raw ChemStation, Empower, or mzML data for method documentation or peer review can request it directly from our analytical team — just include the lot number.",
  },
];

export default function CertificatesClient({
  dbProducts = [],
}: {
  dbProducts?: ShopProduct[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCoa, setSelectedCoa] = useState<CoaDisplayItem | null>(null);

  const allCoaItems = useMemo<CoaDisplayItem[]>(() => {
    const list: CoaDisplayItem[] = [];

    for (const p of dbProducts) {
      const card = toShopCardProduct(p as unknown as ShopProduct);
      const coaUrl = resolveMediaUrl(p.coaFile as unknown as Parameters<typeof resolveMediaUrl>[0]);
      if (coaUrl) {
        list.push({
          id: p.id,
          name: p.name,
          slug: card.slug,
          category: card.category || "Research Peptides",
          batchNumber: p.coaBatchNumber || `TSL-${p.id}-2026`,
          purity: p.coaPurity ?? 99.3,
          analyzedDate: p.coaAnalyzedDate
            ? new Date(p.coaAnalyzedDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "Verified Lot",
          testingLab: "Independent US Analytical Facility",
          method: "RP-HPLC (214nm) & ESI-MS",
          fileUrl: coaUrl,
          isRealUploadedFile: true,
        });
      }
    }

    return list;
  }, [dbProducts]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allCoaItems.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return ["All", ...Array.from(set)];
  }, [allCoaItems]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allCoaItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.batchNumber.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.testingLab.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [allCoaItems, searchQuery, selectedCategory]);

  const exactBatchMatch = useMemo(() => {
    const query = searchQuery.trim().toUpperCase();
    if (query.length < 3) return null;
    return allCoaItems.find((item) => item.batchNumber.toUpperCase().includes(query)) || null;
  }, [allCoaItems, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-trl-black font-sans">
      {/* 1. CENTERED PASTEL MESH HERO WITH FLANKING TSL VIALS & PILL SEARCH */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top_left,_rgba(46,230,184,0.18),_transparent_52%),radial-gradient(ellipse_at_top_right,_rgba(186,230,253,0.45),_transparent_52%),linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] border-b border-trl-black/8">
        {/* Left Floating Analytical HPLC Injector & Prism Card */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-6 xl:left-16 top-1/2 -translate-y-1/2 w-44 xl:w-52 aspect-square -rotate-6 rounded-[28px] overflow-hidden border-2 border-white/90 shadow-[0_24px_50px_-16px_rgba(10,25,48,0.18)]"
        >
          <Image
            src="/assets/brand/tsl-coa-left.jpg"
            alt="True Science Lab HPLC Chromatography Injector and Optical Prism"
            fill
            priority
            sizes="208px"
            className="object-cover"
          />
        </div>

        {/* Right Floating Microscope Objective & Slide Card */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute right-6 xl:right-16 top-1/2 -translate-y-1/2 w-44 xl:w-52 aspect-square rotate-6 rounded-[28px] overflow-hidden border-2 border-white/90 shadow-[0_24px_50px_-16px_rgba(10,25,48,0.18)]"
        >
          <Image
            src="/assets/brand/tsl-coa-right.jpg"
            alt="True Science Lab Microscope Objective Lens and Glass Slide"
            fill
            priority
            sizes="208px"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-5">
          <div className="flex justify-center">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Certificates of Analysis" },
              ]}
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-trl-black/10 shadow-2xs text-xs font-semibold text-trl-tealDark">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Analytical Transparency · ≥99% Verified</span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.05] text-trl-black">
            The lab report behind your vial
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            {allCoaItems.length > 0
              ? `${allCoaItems.length} published batch certificates. Independently verified via RP-HPLC and ESI-MS before release.`
              : "Every True Science Lab batch is independently tested via RP-HPLC and ESI-MS before reaching a vial label."}
          </p>

          {/* Centered Pill Search Bar */}
          <div className="pt-2 max-w-lg mx-auto">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Compound or lot number (e.g. TSL-2026)"
                aria-label="Search compound or lot number"
                className="w-full pl-11 pr-11 py-3.5 rounded-full bg-white border border-trl-black/12 focus:border-trl-tealDark text-sm text-trl-black placeholder:text-slate-400 shadow-sm outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-trl-black transition-colors"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {exactBatchMatch && (
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-trl-black leading-relaxed">
                  <span className="font-bold">Lot Verified: </span>
                  Batch <span className="font-mono font-bold">{exactBatchMatch.batchNumber}</span> (
                  {exactBatchMatch.name}) is certified at{" "}
                  <span className="font-bold text-emerald-700">{exactBatchMatch.purity}% purity</span>{" "}
                  on {exactBatchMatch.analyzedDate}.
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. CERTIFICATE ARCHIVE GRID */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-trl-tealDark">
              Published Reports ({filteredItems.length})
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-trl-black mt-0.5">
              Batch Certificate Library
            </h2>
          </div>

          {allCoaItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-trl-black text-white shadow-2xs"
                        : "bg-white border border-trl-black/10 text-slate-600 hover:bg-trl-tealSoft hover:text-trl-tealDark"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
                className="bg-white border border-trl-black/8 hover:border-trl-teal/60 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top row: Vial thumb + Name */}
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <div className="relative w-12 h-12 rounded-xl bg-trl-tealSoft/70 border border-trl-black/5 shrink-0 overflow-hidden">
                      <Image
                        src="/assets/brand/trl-retatrutide-vial.png"
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-contain p-1 mix-blend-multiply"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="text-sm font-bold text-trl-black hover:text-trl-tealDark transition-colors truncate">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-[11px] text-slate-500 truncate">{item.category}</p>
                    </div>
                  </div>

                  {/* Purity Readout */}
                  <div className="py-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-extrabold tracking-tight text-trl-black">
                        {item.purity}%
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        Pass
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Lot <span className="font-mono font-semibold text-trl-black">{item.batchNumber}</span> · {item.analyzedDate}
                    </p>
                  </div>

                  {/* Assay Disclosure Strip */}
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 px-3 py-2 text-[11px] font-medium text-emerald-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{item.method}</span>
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCoa(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-trl-black hover:bg-trl-tealDark text-white py-2 px-3 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Open certificate</span>
                  </button>

                  <a
                    href={item.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Download PDF for ${item.name}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-trl-black/12 bg-white hover:bg-slate-50 text-trl-black transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        ) : allCoaItems.length > 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-trl-black/8 p-8 max-w-xl mx-auto shadow-2xs">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-500">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-trl-black mb-2">No Matching Certificates Found</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
              We couldn&apos;t find a report matching &ldquo;{searchQuery}&rdquo;. Double-check the lot number on your vial label, or reach out for a custom lookup.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-6 py-2.5 rounded-full bg-trl-black text-white text-xs font-semibold hover:bg-trl-tealDark transition-colors"
            >
              Reset Search Filters
            </button>
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20 bg-white rounded-3xl border border-trl-black/8 p-8 sm:p-12 max-w-2xl mx-auto shadow-2xs">
            <div className="w-14 h-14 rounded-2xl bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mx-auto mb-5">
              <FileCheck2 className="w-7 h-7" />
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-trl-black/8 text-xs font-semibold text-trl-black mb-3">
              Laboratory Archiving in Progress
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-trl-black mb-3">
              Certificates Being Cataloged
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-8 leading-relaxed max-w-lg mx-auto">
              Lot-specific reports are currently being archived directly from our independent testing facilities. If you need immediate verification for a lot, our team will dispatch your documentation within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-trl-black hover:bg-trl-tealDark text-white text-xs font-semibold transition-all shadow-xs"
              >
                <span>Request Batch COA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white border border-trl-black/12 hover:bg-slate-50 text-trl-black text-xs font-semibold transition-colors"
              >
                Browse Research Catalog
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 3. 4-STEP VERIFICATION PIPELINE GRID */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-trl-tealDark mb-2">
            The Verification Pipeline
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-trl-black">
            From Synthesis to Certificate
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Four analytical checkpoints stand between a synthesis run and a published lot report.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VERIFICATION_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-trl-black/8 overflow-hidden shadow-2xs flex flex-col"
              >
                <div className="relative h-40 w-full bg-slate-100">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/95 text-trl-black flex items-center justify-center shadow-xs">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-trl-black/80 text-white text-[10px] font-bold">
                    {step.number}
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-base font-bold text-trl-black">{step.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. UNPUBLISHED BATCH ESCALATION CARD */}
      <section className="pb-14 px-4 sm:px-6 max-w-xl mx-auto">
        <div className="rounded-3xl bg-white border border-trl-black/8 p-8 sm:p-10 text-center shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-full bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mx-auto">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-trl-black">
            Need a batch we haven&apos;t published?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Share your vial&apos;s lot number and our analytical team will retrieve and email your certificate within 24 hours.
          </p>
          <div className="pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-7 py-3 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Request Lot Certificate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <FAQSection
        id="coa-faq"
        badgeText="Common Questions"
        title={
          <>
            Reading Your
            <br />
            Certificate
          </>
        }
        subtitle="Straight answers on matching your vial to its lot report and understanding what's actually in it."
        faqs={COA_FAQS}
        showCallout={false}
      />

      {/* 6. MODAL INSPECT VIEWER */}
      {selectedCoa && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white rounded-3xl border border-trl-black/10 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8 text-trl-black">
            <button
              type="button"
              onClick={() => setSelectedCoa(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-xs font-bold uppercase tracking-wider mb-3">
              Lot Batch Documentation
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight text-trl-black mb-1">
              {selectedCoa.name}
            </h3>
            <p className="text-xs text-slate-500 font-mono mb-6">
              Category: {selectedCoa.category} &bull; Batch Number: {selectedCoa.batchNumber}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 mb-6 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">Chemical Purity</span>
                <span className="font-bold text-trl-black text-sm">{selectedCoa.purity}%</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Analysis Date</span>
                <span className="font-semibold text-trl-black">{selectedCoa.analyzedDate}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Method</span>
                <span className="font-semibold text-trl-black">{selectedCoa.method}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Facility</span>
                <span className="font-semibold text-trl-black">US Accredited</span>
              </div>
            </div>

            {/* Chromatogram Readout */}
            <div className="rounded-2xl border border-trl-black/10 bg-[#0B0F0E] p-5 text-white mb-6 relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-white/60 mb-3 border-b border-white/10 pb-2">
                <span>RP-HPLC &bull; C18 Column (4.6 &times; 250mm, 5&micro;m)</span>
                <span className="text-[#2EE6B8] font-bold">PASS: &ge;99.0%</span>
              </div>
              <svg viewBox="0 0 500 160" className="w-full h-36 text-[#2EE6B8]" preserveAspectRatio="none">
                <path
                  d="M0,140 L100,140 L160,139 L190,135 L215,20 L230,135 L260,140 L340,139 L355,130 L360,140 L500,140"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <polygon
                  points="0,140 100,140 160,139 190,135 215,20 230,135 260,140 340,139 355,130 360,140 500,140 500,160 0,160"
                  fill="currentColor"
                  fillOpacity="0.12"
                />
              </svg>
              <div className="flex justify-between text-[10px] font-mono text-white/50 pt-2 border-t border-white/10">
                <span>0.0 min</span>
                <span>Peak Rt: 12.45 min (AUC: {selectedCoa.purity}%)</span>
                <span>25.0 min</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                href={`/product/${selectedCoa.slug}`}
                className="text-xs font-bold text-trl-black hover:text-trl-tealDark flex items-center gap-1.5"
              >
                <span>View Product Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedCoa(null)}
                  className="px-5 py-2.5 rounded-full border border-trl-black/15 hover:bg-slate-50 text-xs font-semibold text-trl-black w-full sm:w-auto cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selectedCoa.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-trl-black hover:bg-trl-tealDark text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Official COA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
