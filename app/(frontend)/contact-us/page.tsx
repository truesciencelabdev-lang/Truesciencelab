import type { Metadata } from "next";
import ContactUsClient from "@/components/contact/ContactUsClient";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "Contact Us | True Science Lab",
  description:
    "Contact True Science Lab about orders, lot certificates or institutional pricing. We usually reply in one business day.",
  alternates: {
    canonical: `${siteUrl}/contact-us`,
  },
  openGraph: {
    title: "Contact Us | True Science Lab",
    description:
      "Reach our support team by form or email, Monday to Friday, about orders, test certificates and laboratory quotes.",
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
        "Contact True Science Lab about your order, a lot certificate or laboratory pricing.",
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
