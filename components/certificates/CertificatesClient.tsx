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
    title: "Sample Drawn",
    description:
      "One lot number covers one production batch. A sample from that lot is set aside and sent for outside testing.",
    image: "/assets/certificates/step-01-lot-sampling.jpg",
    icon: Beaker,
  },
  {
    number: "02",
    title: "HPLC Purity Reading",
    description:
      "RP-HPLC separates the sample into peaks. Purity is the main peak's share of total area; water and salts go unmeasured.",
    image: "/assets/certificates/step-02-hplc-scan.jpg",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "Molecular Mass Check",
    description:
      "ESI-MS measures the molecule's mass, which is then compared with the value expected for the compound.",
    image: "/assets/certificates/step-03-mass-spec.jpg",
    icon: Microscope,
  },
  {
    number: "04",
    title: "Certificate Posted",
    description:
      "The certificate lists product, lot number, HPLC purity, mass result and analysis date. Once published, it is searchable on this page.",
    image: "/assets/certificates/step-04-certificate-published.jpg",
    icon: ClipboardCheck,
  },
];

const COA_FAQS: FAQItem[] = [
  {
    question: "Which tests are run on a lot, and why?",
    answer:
      "Two. RP-HPLC reports the main peak as a share of everything the detector sees. ESI-MS shows whether the measured mass matches the expected mass. Neither tests for sterility, water content, salts or peptide sequence.",
  },
  {
    question: "Where is the lot number, and how is it used?",
    answer:
      "It is printed on the vial label (example: TSL-2026-9912). Type it into the page's search box. If that lot has a published certificate, it appears in the list. No account is needed.",
  },
  {
    question: "What do the peaks on a chromatogram mean?",
    answer:
      "Each peak is something the detector saw, placed by retention time and sized by UV absorbance. HPLC purity is the main peak's share of the total area. Our target is ≥99.0%, which leaves 1.0% or less for all smaller peaks together.",
  },
  {
    question: "Does True Science Lab test its own lots?",
    answer:
      "No. A sample from each lot goes to an independent third-party laboratory, which runs the RP-HPLC and ESI-MS analyses. A published certificate shows its reported results.",
  },
  {
    question: "Can my institution ask for additional test data?",
    answer:
      "You can ask. A certificate covers purity, mass and analysis date, and we cannot promise instrument files. Send the lot number and your requirement, and we will say what is available.",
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
          batchNumber: p.coaBatchNumber || "—",
          purity: p.coaPurity ?? "—",
          analyzedDate: p.coaAnalyzedDate
            ? new Date(p.coaAnalyzedDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "unknown date",
          testingLab: "Independent Third-Party Laboratory",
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
      <section className="relative overflow-hidden -mt-[68px] sm:-mt-[84px] pt-[164px] sm:pt-[212px] pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top_left,_rgba(46,230,184,0.18),_transparent_52%),radial-gradient(ellipse_at_top_right,_rgba(186,230,253,0.45),_transparent_52%),linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] border-b border-trl-black/8">
        {/* Left Floating Analytical HPLC Injector & Prism Card */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute left-6 xl:left-16 top-[calc(50%+42px)] -translate-y-1/2 w-44 xl:w-52 aspect-square -rotate-6 rounded-[28px] overflow-hidden border-2 border-white/90 shadow-[0_24px_50px_-16px_rgba(10,25,48,0.18)]"
        >
          <Image
            src="/assets/brand/tsl-coa-left.jpg"
            alt="Steel HPLC injector beside a clear glass prism"
            fill
            priority
            sizes="208px"
            className="object-cover"
          />
        </div>

        {/* Right Floating Microscope Objective & Slide Card */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute right-6 xl:right-16 top-[calc(50%+42px)] -translate-y-1/2 w-44 xl:w-52 aspect-square rotate-6 rounded-[28px] overflow-hidden border-2 border-white/90 shadow-[0_24px_50px_-16px_rgba(10,25,48,0.18)]"
        >
          <Image
            src="/assets/brand/tsl-coa-right.jpg"
            alt="Glass slide under a steel microscope objective"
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
            <span>HPLC, ESI-MS · ≥99% Target</span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] leading-[1.05] text-trl-black">
            Certificates of Analysis by lot
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            {allCoaItems.length > 0
              ? `Certificates online: ${allCoaItems.length}. An independent laboratory ran the RP-HPLC and ESI-MS tests.`
              : "Independent RP-HPLC and ESI-MS testing covers a sample from each lot. Results appear here once published."}
          </p>

          {/* Centered Pill Search Bar */}
          <div className="pt-2 max-w-lg mx-auto">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Compound name or lot, e.g. TSL-2026"
                aria-label="Compound name or lot number"
                className="w-full pl-11 pr-11 py-3.5 rounded-full bg-white border border-trl-black/12 focus:border-trl-tealDark text-sm text-trl-black placeholder:text-slate-400 shadow-sm outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-trl-black transition-colors"
                  title="Reset search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {exactBatchMatch && (
              <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-trl-black leading-relaxed">
                  <span className="font-bold">Report found: </span>
                  Lot <span className="font-mono font-bold">{exactBatchMatch.batchNumber}</span> (
                  {exactBatchMatch.name}) was reported at{" "}
                  <span className="font-bold text-emerald-700">{exactBatchMatch.purity}% (HPLC)</span>{" "}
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
              Reports Shown ({filteredItems.length})
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-trl-black mt-0.5">
              Published Certificates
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
                        src="/assets/brand/tsl-retatrutide-vial.png"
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
                        HPLC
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
                    <span>View summary</span>
                  </button>

                  <a
                    href={item.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open PDF for ${item.name}`}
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
            <h3 className="text-lg font-bold text-trl-black mb-2">Search Found No Certificates</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
              No published certificate matches “{searchQuery}”. Check the number against your vial label, or send us the lot number.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-6 py-2.5 rounded-full bg-trl-black text-white text-xs font-semibold hover:bg-trl-tealDark transition-colors"
            >
              Show All Reports
            </button>
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20 bg-white rounded-3xl border border-trl-black/8 p-8 sm:p-12 max-w-2xl mx-auto shadow-2xs">
            <div className="w-14 h-14 rounded-2xl bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mx-auto mb-5">
              <FileCheck2 className="w-7 h-7" />
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-trl-black/8 text-xs font-semibold text-trl-black mb-3">
              Filed by Lot Number
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-trl-black mb-3">
              No Certificates Yet
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-8 leading-relaxed max-w-lg mx-auto">
              Published certificates will be listed here by compound and lot number. For a lot you already have, send us its number and we will tell you what is available.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-trl-black hover:bg-trl-tealDark text-white text-xs font-semibold transition-all shadow-xs"
              >
                <span>Ask About COAs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white border border-trl-black/12 hover:bg-slate-50 text-trl-black text-xs font-semibold transition-colors"
              >
                View Catalog
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* 3. 4-STEP VERIFICATION PIPELINE GRID */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-trl-tealDark mb-2">
            How Testing Works
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-trl-black">
            From Sample to Certificate
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Each certificate starts with a lot sample and follows these four steps.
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
            Is your lot not listed here?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Send the lot number from your vial label. We usually reply within one business day, Monday to Friday.
          </p>
          <div className="pt-1">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-7 py-3 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Send Lot Number</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <FAQSection
        id="coa-faq"
        badgeText="Quick Answers"
        title={
          <>
            Certificates
            <br />
            Explained
          </>
        }
        subtitle="How to find a lot number, what each test measures and what a certificate leaves out."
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
              Published Lot Report
            </div>

            <h3 className="text-2xl font-extrabold tracking-tight text-trl-black mb-1">
              {selectedCoa.name}
            </h3>
            <p className="text-xs text-slate-500 font-mono mb-6">
              Group: {selectedCoa.category} • Lot Number: {selectedCoa.batchNumber}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 mb-6 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">HPLC Purity</span>
                <span className="font-bold text-trl-black text-sm">{selectedCoa.purity}%</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Date Analyzed</span>
                <span className="font-semibold text-trl-black">{selectedCoa.analyzedDate}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Method</span>
                <span className="font-semibold text-trl-black">{selectedCoa.method}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Lab</span>
                <span className="font-semibold text-trl-black">Third-Party</span>
              </div>
            </div>

            {/* Chromatogram Readout */}
            <div className="rounded-2xl border border-trl-black/10 bg-[#0B0F0E] p-5 text-white mb-6 relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-white/60 mb-3 border-b border-white/10 pb-2">
                <span>Illustration of an RP-HPLC trace</span>
                <span className="text-[#2EE6B8] font-bold">SPEC: ≥99.0%</span>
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
                <span>Main peak (HPLC purity: {selectedCoa.purity}%)</span>
                <span>25.0 min</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                href={`/product/${selectedCoa.slug}`}
                className="text-xs font-bold text-trl-black hover:text-trl-tealDark flex items-center gap-1.5"
              >
                <span>Go to Product</span>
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
                  <span>Open COA PDF</span>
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
