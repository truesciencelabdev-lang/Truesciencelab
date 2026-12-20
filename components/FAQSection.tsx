"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import TrustMarqueeStrip from "@/components/TrustMarqueeStrip";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FaqAccordionGridProps {
  faqs: FAQItem[];
  columns?: 1 | 2;
  defaultOpenIndex?: number | null;
}

export function FaqAccordionGrid({
  faqs,
  columns = 2,
  defaultOpenIndex = 0,
}: FaqAccordionGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div
      className={
        columns === 2
          ? "grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-start"
          : "flex flex-col gap-3 sm:gap-3.5"
      }
    >
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const num = String(index + 1).padStart(2, "0");
        return (
          <div
            key={faq.question ?? index}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen
                ? "bg-[#F4FBF9] border-trl-tealDark/30 shadow-[0_12px_28px_-16px_rgba(15,61,51,0.2)]"
                : "bg-white border-trl-black/[0.08] hover:border-trl-tealDark/25 hover:bg-[#FAFCFC]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full px-4 py-4 sm:px-5 sm:py-5 flex items-start justify-between gap-3.5 text-left cursor-pointer group"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  className={`font-ui text-[11px] font-semibold tracking-[0.06em] mt-1 shrink-0 transition-colors ${
                    isOpen ? "text-trl-tealDark" : "text-trl-muted/65 group-hover:text-trl-tealDark"
                  }`}
                >
                  {num}
                </span>
                <span className="font-sans text-[15px] sm:text-[17px] font-semibold leading-snug text-trl-black group-hover:text-trl-tealDark transition-colors">
                  {faq.question}
                </span>
              </div>
              <span
                className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors ${
                  isOpen
                    ? "bg-trl-tealDark text-white"
                    : "bg-slate-100 text-trl-black group-hover:bg-trl-tealSoft group-hover:text-trl-tealDark"
                }`}
              >
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 pl-10 sm:px-5 sm:pb-5 sm:pl-12 text-[13.5px] sm:text-[15px] text-trl-muted leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface FAQSectionProps {
  id?: string;
  badgeText?: string;
  title?: React.ReactNode;
  subtitle?: string;
  faqs?: FAQItem[];
  showCallout?: boolean;
  calloutTitle?: string;
  calloutText?: string;
  calloutButtonText?: string;
  calloutButtonLink?: string;
  className?: string;
  showMarqueeStrip?: boolean;
}

export default function FAQSection({
  id = "faq-section",
  badgeText = "Laboratory FAQ",
  title,
  faqs = DEFAULT_FAQS,
  calloutButtonLink = "/faq",
  className = "",
  showMarqueeStrip = true,
}: FAQSectionProps) {
  return (
    <>
      {showMarqueeStrip && <TrustMarqueeStrip />}
      <section
        id={id}
        className={`relative z-20 bg-white border-t border-trl-black/[0.06] font-sans ${className}`}
      >
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="space-y-1.5">
              <span className="font-ui block text-[11px] font-semibold uppercase tracking-[0.14em] text-trl-tealDark">
                {badgeText}
              </span>
              <h2 className="font-display text-[28px] sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black">
                {title ?? "Common questions"}
              </h2>
            </div>
            <Link
              href={calloutButtonLink || "/faq"}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-trl-black/10 bg-slate-50 hover:bg-trl-tealSoft text-xs sm:text-sm font-semibold text-trl-tealDark transition-colors whitespace-nowrap"
            >
              Full FAQ &rarr;
            </Link>
          </div>

          <FaqAccordionGrid faqs={faqs} columns={2} defaultOpenIndex={0} />
        </div>
      </section>
    </>
  );
}
