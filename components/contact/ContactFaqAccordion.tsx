"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface ContactFaqItem {
  question: string;
  answer: string;
}

const DEFAULT_CONTACT_FAQS: ContactFaqItem[] = [
  {
    question: "What is the typical turnaround time for laboratory inquiries?",
    answer:
      "All inquiries submitted via our contact portal or sent to orders@truesciencelab.com receive a direct, detailed response from our technical team within 24 hours during standard laboratory operating hours (Monday through Friday, 8:00 AM – 6:00 PM EST).",
  },
  {
    question: "How do I request institutional quotes or volume purchase terms?",
    answer:
      "Select 'Institutional & Bulk Quote' in the contact form or email orders@truesciencelab.com with the compound names, desired vial quantities or milligrams, and target procurement timeline. Volume quotes and institutional invoicing terms are processed within one business day.",
  },
  {
    question: "Do you support custom peptide synthesis for proprietary sequences?",
    answer:
      "Yes. We support custom solid-phase peptide synthesis (SPPS) for research institutions, academic labs, and biotechnology partners. Submit your desired amino acid sequence, target scale (mg to grams), and purity threshold (≥95% to ≥99%) for a detailed feasibility review.",
  },
  {
    question: "How can I verify the Certificate of Analysis for a vial in my laboratory?",
    answer:
      "Every shipment is keyed to a unique batch number printed on the vial label. You can enter your batch number on our online Lot Verification portal (/certificates) to instantly inspect the matching reverse-phase HPLC chromatogram and mass spectrometry report, or request a digital copy from our team.",
  },
  {
    question: "Why does True Science Lab provide written support rather than telephone support?",
    answer:
      "Managing inquiries in writing ensures absolute precision when referencing chemical formulations, batch lot codes, molecular sequences, and laboratory shipping addresses. Written records protect both researchers and our facility against transcription errors.",
  },
  {
    question: "Can your support team provide dosage or in-vivo administration guidance?",
    answer:
      "No. In strict compliance with regulatory standards, all peptide compounds synthesized by True Science Lab are exclusively for in-vitro laboratory research, cell culture investigations, and analytical assay calibration. We cannot provide instructions for human, veterinary, or clinical use.",
  },
];

export default function ContactFaqAccordion({
  faqs = DEFAULT_CONTACT_FAQS,
}: {
  faqs?: ContactFaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#060B18] border-t border-white/10 font-caviar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Dark Cobalt-Accented Card */}
        <div className="lg:col-span-4 bg-gradient-to-br from-[#0F1B35] to-[#0A1120] text-white border border-blue-500/25 rounded-xl p-5 sm:p-6 lg:p-8 shadow-md">
          <h2 className="font-butler text-xl sm:text-2xl lg:text-[30px] font-normal tracking-[-0.01em] leading-snug text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 sm:mt-3 text-xs lg:text-sm text-slate-300 leading-relaxed">
            Can&apos;t find the answer to your question? Send us an inquiry and our scientific support team will get back to you promptly.
          </p>
          <a
            href="mailto:orders@truesciencelab.com"
            className="mt-4 sm:mt-6 inline-flex items-center justify-center bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-2.5 rounded-[4px] transition-colors shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
          >
            Send Email
          </a>
        </div>

        {/* Right Rounded Accordion Cards */}
        <div className="lg:col-span-8 space-y-2.5 sm:space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-white/10 rounded-lg bg-[#0A1120] overflow-hidden hover:border-blue-500/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
