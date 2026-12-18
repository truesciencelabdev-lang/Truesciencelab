"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, HelpCircle } from "lucide-react";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import TrustMarqueeStrip from "@/components/TrustMarqueeStrip";

export interface FAQItem {
  question: string;
  answer: string;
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
  badgeText = "Support FAQ",
  title,
  subtitle = "Quick answers to common questions about our research compounds, analytical testing, quality standards, and ordering policies.",
  faqs = DEFAULT_FAQS,
  showCallout = false,
  calloutTitle = "Still have questions?",
  calloutText = "Need lot-specific documentation or order assistance? Reach out to our laboratory support team.",
  calloutButtonText = "View Full FAQ",
  calloutButtonLink = "/faq",
  className = "",
  showMarqueeStrip = true,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {showMarqueeStrip && <TrustMarqueeStrip />}
      <section
        id={id}
        className={`relative z-20 bg-[#F8FAFC] py-14 sm:py-20 border-t border-trl-black/8 font-sans ${className}`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Centered Amino Club-style Header */}
          <div className="text-center mb-10 sm:mb-12 space-y-3">
            {badgeText && (
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-trl-black/10 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-trl-tealDark shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {badgeText}
              </span>
            )}
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.03em] text-trl-black leading-tight">
              {title ?? "Frequently Asked Questions"}
            </h2>
            {subtitle && (
              <p className="text-sm sm:text-[15px] text-trl-muted max-w-xl mx-auto leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {/* Standalone White Rounded Accordion Cards */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question ?? index}
                  className="rounded-2xl bg-white border border-trl-black/8 shadow-2xs overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-sans text-base sm:text-[18px] font-semibold text-trl-black leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-trl-black text-white"
                          : "bg-slate-100 text-trl-black"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-[15px] sm:text-base text-trl-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Optional "Still have questions?" Escalation Card or Link */}
          {showCallout ? (
            <div className="mt-10 rounded-3xl bg-white border border-trl-black/8 p-7 sm:p-9 text-center shadow-xs max-w-xl mx-auto space-y-3.5">
              <div className="w-11 h-11 rounded-full bg-trl-tealSoft text-trl-tealDark flex items-center justify-center mx-auto">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-trl-black">
                {calloutTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                {calloutText}
              </p>
              <div className="pt-1">
                <Link
                  href={calloutButtonLink}
                  className="inline-flex items-center gap-2 rounded-full bg-trl-black hover:bg-trl-tealDark text-white px-6 py-3 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>{calloutButtonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 text-center">
              <Link
                href={calloutButtonLink}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft border border-trl-black/12 text-trl-black px-6 py-3 text-xs sm:text-sm font-semibold shadow-2xs transition-colors"
              >
                <span>{calloutButtonText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
