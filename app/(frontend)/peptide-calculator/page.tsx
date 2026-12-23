import React from "react";
import type { Metadata } from "next";
import PeptideCalculatorClient from "@/components/calculator/PeptideCalculatorClient";
import { CALCULATOR_FAQS } from "@/lib/calculatorFaqs";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Peptide Calculator: Concentration & Reconstitution | True Science Lab";
const DESCRIPTION =
  "Peptide calculator for laboratory research use only. Vial mass and diluent volume give the concentration in mg/mL and mcg/mL, with a reconstitution guide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/peptide-calculator` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/peptide-calculator`,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/assets/brand/tsl-retatrutide-vial.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/tsl-retatrutide-vial.png`],
  },
};

export default function PeptideCalculatorPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (CALCULATOR_FAQS || []).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="min-h-screen bg-white text-trl-black font-sans">
        <PeptideCalculatorClient />
      </main>
      <Footer />
    </>
  );
}
