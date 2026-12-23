import React from "react";
import AboutUsClient from "@/components/about/AboutUsClient";
import type { FAQItem } from "@/components/FAQSection";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "About True Science Lab | Pure Peptide Synthesis for Research Excellence";
const DESCRIPTION =
  "Inside the US facility behind True Science Lab: automated solid-phase peptide synthesis, independent HPLC and mass spectrometry verification, and a Certificate of Analysis on every batch. RUO.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/about-us` },
  openGraph: {
    title: TITLE,
    description:
      "A US-based synthesis facility, independent HPLC and mass spectrometry verification, and a Certificate of Analysis on every batch. For laboratory research use only.",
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
    question: "Where are True Science Lab research peptides synthesized?",
    answer:
      "All True Science Lab compounds are manufactured in domestic United States laboratory facilities equipped with automated solid-phase peptide synthesis (SPPS) platforms, high-vacuum lyophilization manifolds, and controlled cleanroom environments.",
  },
  {
    question: "What analytical methods verify compound purity and identity?",
    answer:
      "Every batch is verified through reverse-phase High-Performance Liquid Chromatography (RP-HPLC) with photodiode array detection to quantify chemical purity, combined with Electrospray Ionization Mass Spectrometry (ESI-MS) to confirm exact molecular mass against theoretical sequence.",
  },
  {
    question: "Are analytical tests performed in-house or by independent laboratories?",
    answer:
      "To ensure absolute neutrality and objective compliance, analytical verification is performed by accredited third-party analytical laboratories. Every lot report includes spectral chromatograms, raw integration data, and analyst sign-offs.",
  },
  {
    question: "What is your guaranteed analytical purity threshold?",
    answer:
      "We guarantee a minimum purity threshold of ≥99.0% across our catalog. Any synthesis lot failing to reach this analytical purity standard is rejected and never released to researchers.",
  },
  {
    question: "How are vials stored and handled prior to dispatch?",
    answer:
      "Finished lyophilized peptides are hermetically sealed in Type-1 borosilicate glass vials with PTFE-faced butyl stoppers under inert gas, stored at -20°C in cryogenic laboratory freezers, and packed with insulated thermal buffering for outbound shipping.",
  },
  {
    question: "How can researchers verify the Certificate of Analysis (COA)?",
    answer:
      "Each vial features a unique printed lot identifier. Researchers can look up the corresponding batch on our public Certificates repository or download the complete PDF COA containing HPLC purity charts and ESI-MS spectral curves directly from the product page.",
  },
  {
    question: "What regulatory standards govern the use of these compounds?",
    answer:
      "All compounds supplied by True Science Lab are sold strictly for in-vitro laboratory research and biochemical investigation (RUO). They are not intended for human or veterinary use, clinical diagnostics, pharmaceuticals, cosmetics, or consumer applications.",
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
        "United States supplier of research-grade peptides produced by solid-phase peptide synthesis and verified by independent HPLC and mass spectrometry analysis, with a Certificate of Analysis on every batch. For laboratory research use only.",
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
