import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FaqHubClient from "@/components/faq/FaqHubClient";
import { ALL_VISIBLE_FAQS } from "@/lib/faqHubData";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | True Science Lab",
  description:
    "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from True Science Lab.",
  alternates: {
    canonical: `${siteUrl}/faq`,
  },
  openGraph: {
    title: "Frequently Asked Questions | True Science Lab",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from True Science Lab.",
    url: `${siteUrl}/faq`,
    siteName: "True Science Lab",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/brand/trl-retatrutide-vial.png`,
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions | True Science Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | True Science Lab",
    description:
      "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from True Science Lab.",
    images: [`${siteUrl}/assets/brand/trl-retatrutide-vial.png`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "True Science Lab",
      url: `${siteUrl}/`,
      email: "orders@truesciencelab.com",
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "True Science Lab",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/faq#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "FAQ",
          item: `${siteUrl}/faq`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/faq#webpage`,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      name: "Frequently Asked Questions | True Science Lab",
      description:
        "Answers on research peptide purity and COAs, shipping and tracking, payments, storage, returns, and compliance from True Science Lab.",
      inLanguage: "en-US",
      mainEntity: ALL_VISIBLE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.plainAnswer,
        },
      })),
    },
  ],
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-trl-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <FaqHubClient />

      <Footer />
    </main>
  );
}
