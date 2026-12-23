import type { Metadata } from "next";
import ContactUsClient from "@/components/contact/ContactUsClient";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Contact Us | True Science Lab",
  description:
    "Get in touch with True Science Lab for batch Certificates of Analysis, institutional quotes, or laboratory order support.",
  alternates: {
    canonical: `${siteUrl}/contact-us`,
  },
  openGraph: {
    title: "Contact Us | True Science Lab",
    description:
      "Get in touch with True Science Lab's laboratory support team for technical inquiries, institutional quotes, or order support.",
    url: `${siteUrl}/contact-us`,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/og/home.jpg`, width: 1200, height: 630 }],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "True Science Lab",
      alternateName: ["TSL", "TrueScienceLab"],
      url: siteUrl,
      email: "orders@truesciencelab.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "orders@truesciencelab.com",
          areaServed: "US",
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact-us#webpage`,
      url: `${siteUrl}/contact-us`,
      name: "Contact Us | True Science Lab",
      description:
        "Contact True Science Lab for batch COA verification, institutional quotes, and laboratory support.",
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
