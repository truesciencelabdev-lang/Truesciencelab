"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogFaq } from "@/lib/types/blog";

export default function BlogFaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5 sm:space-y-3 font-caviar">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.id ?? index}
            className="border border-white/10 rounded-lg bg-[#121917] overflow-hidden hover:border-trl-teal/30 transition-colors"
          >
            <button
              type="button"
              className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-white/[0.03] transition-colors cursor-pointer select-none"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`blog-faq-answer-${index}`}
            >
              <span className="text-xs sm:text-sm font-bold text-white leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={`blog-faq-answer-${index}`}
                className="px-4 pb-4 sm:px-5 sm:pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
