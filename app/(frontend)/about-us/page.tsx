import React from "react";
import AboutUsClient from "@/components/about/AboutUsClient";
import type { FAQItem } from "@/components/FAQSection";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "About True Science Lab | US-Based Supplier of Research Peptides";
const DESCRIPTION =
  "About True Science Lab, a US-based supplier of peptides for laboratory research use only: who may buy, independent lot testing, and certificate lookup.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/about-us` },
  openGraph: {
    title: TITLE,
    description:
      "A US-based peptide supplier using independent HPLC and mass spectrometry testing on a sample from each lot. For laboratory research use only.",
    url: `${siteUrl}/about-us`,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/assets/brand/tsl-contact-left.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/tsl-contact-left.jpg`],
  },
};

const ABOUT_FAQS: FAQItem[] = [
  {
    question: "Where do True Science Lab orders ship from?",
    answer:
      "True Science Lab is a US-based supplier, and orders are dispatched from the United States within 1–3 business days after payment clears, Monday to Friday, excluding federal holidays.",
  },
  {
    question: "What do HPLC and mass spectrometry each show?",
    answer:
      "RP-HPLC reports purity as the main peak's share of the total peak area. ESI-MS compares the measured molecular mass with the expected mass. Neither test proves sequence, sterility or safety.",
  },
  {
    question: "Who carries out the analytical testing for each lot?",
    answer:
      "An independent third-party laboratory tests a sample from each lot. A certificate lists the product name, lot number, HPLC purity, mass spectrometry result and analysis date.",
  },
  {
    question: "What is your HPLC release specification?",
    answer:
      "We set ≥99.0% by HPLC as the release specification for peptides. This is a target, and each published certificate states the figure measured for that lot.",
  },
  {
    question: "How should sealed vials be stored after delivery?",
    answer:
      "Keep sealed lyophilized vials in a laboratory freezer at -20°C, away from light and moisture. They travel in insulated packaging with cooling gel packs, so move them to the freezer when the parcel arrives.",
  },
  {
    question: "Where can I find a Certificate of Analysis (COA)?",
    answer:
      "Search the Certificates page by compound name or lot number; no account is needed. Only published certificates appear there. For any other lot, send us the lot number printed on your vial label through the contact form.",
  },
  {
    question: "Who may buy these compounds, and for what use?",
    answer:
      "Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. Sales are for in-vitro laboratory research only, never human or veterinary use, nor any drug, supplement, food, cosmetic or diagnostic purpose.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "True Science Lab",
      alternateName: ["TSL", "TrueScienceLab"],
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/brand/tsl-logo-mark.png`,
      },
      description:
        "US-based supplier of research compounds for laboratories. An independent laboratory tests a sample from each lot by HPLC and mass spectrometry. For laboratory research use only, not for human or veterinary use.",
      email: "orders@truesciencelab.com",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "orders@truesciencelab.com",
        areaServed: "US",
        availableLanguage: "English",
      },
    },
    {
      "@type": "AboutPage",
      "@id": `${siteUrl}/about-us#webpage`,
      url: `${siteUrl}/about-us`,
      name: TITLE,
      description: DESCRIPTION,
      mainEntity: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
      breadcrumb: { "@id": `${siteUrl}/about-us#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/about-us#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${siteUrl}/about-us` },
      ],
    },
  ],
};

export default function AboutUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutUsClient faqs={ABOUT_FAQS} />
    </>
  );
}
