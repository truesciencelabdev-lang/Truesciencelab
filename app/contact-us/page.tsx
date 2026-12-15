import type { Metadata } from "next";
import ContactUsClient from "@/components/contact/ContactUsClient";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Contact Us | TRL Research",
  description:
    "Get in touch with TRL Research for batch Certificates of Analysis, institutional quotes, or laboratory order support.",
  alternates: {
    canonical: `${siteUrl}/contact-us`,
  },
  openGraph: {
    title: "Contact Us | TRL Research",
    description:
      "Get in touch with TRL Research's laboratory support team for technical inquiries, institutional quotes, or order support.",
    url: `${siteUrl}/contact-us`,
    siteName: "TRL Research",
    type: "website",
    images: [{ url: `${siteUrl}/assets/axiom-about-lab.jpg` }],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "TRL Research",
      alternateName: "TRL",
      url: siteUrl,
      email: "orders@trlresearch.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "orders@trlresearch.com",
          areaServed: "US",
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact-us#webpage`,
      url: `${siteUrl}/contact-us`,
      name: "Contact Us | TRL Research",
      description:
        "Contact TRL Research for batch COA verification, institutional quotes, and laboratory support.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
    },
  ],
};

export default function ContactUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <ContactUsClient />
    </>
  );
}
