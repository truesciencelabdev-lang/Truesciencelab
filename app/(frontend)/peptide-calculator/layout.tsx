import type { Metadata } from "next";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Peptide Concentration Calculator | True Science Lab";
const DESCRIPTION =
  "Turn vial mass and added diluent into peptide concentration (mg/mL, mcg/mL). Includes the formula, worked examples and vial size chart. Research use only.";
const PAGE_URL = `${siteUrl}/peptide-calculator`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Peptide Reconstitution Calculator",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/og/home.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/og/home.jpg`],
  },
};

const RECONSTITUTION_STEPS = [
  {
    name: "Prep",
    text: "Leave the sealed vial and the diluent at room temperature for 20–30 minutes before opening either one. Follow your laboratory's aseptic technique on a clear, clean bench. Finish the concentration arithmetic first and write down the target figure, so the diluent volume is settled before the vial is open.",
  },
  {
    name: "Transfer",
    text: "Measure the planned diluent volume with a calibrated pipette. Tilt the vial and let the liquid run slowly down the inside wall so that it does not strike the powder. A forceful stream causes foam, and foaming can make a peptide unfold and clump. Stand the vial upright afterward.",
  },
  {
    name: "Dissolve",
    text: "Swirl the vial gently and give the powder time to go into solution. Many lyophilized peptides dissolve within minutes, while others need longer. Never shake the vial, because foam can make a peptide clump. If cloudiness or particles remain, set the solution aside and check the solvent, pH, temperature and mixing before any assay.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: "Peptide Reconstitution Calculator",
      url: PAGE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any up-to-date browser",
      browserRequirements: "Requires JavaScript",
      description:
        "Turn vial mass and added diluent into peptide concentration (mg/mL, mcg/mL). Includes the formula, worked examples and vial size chart. Research use only.",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${siteUrl}/#organization` },
      featureList: [
        "Nominal mcg/mL and mg/mL results",
        "Worked concentration formula",
        "Accepts your own mass and volume figures",
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${siteUrl}/#website` },
      author: {
        "@type": "Organization",
        name: "True Science Lab",
        url: `${siteUrl}/about-us`,
      },
      dateModified: "2026-12-23",
      mainEntity: { "@id": `${PAGE_URL}#app` },
      inLanguage: "en-US",
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Peptide Calculator", item: PAGE_URL },
      ],
    },
    {
      "@type": "HowTo",
      "@id": `${PAGE_URL}#howto`,
      name: "Three-step peptide reconstitution method",
      description:
        "Warm the vial to room temperature, add diluent slowly down the wall, then swirl so the peptide dissolves with little foam.",
      supply: [
        { "@type": "HowToSupply", name: "Sealed lyophilized peptide vial" },
        { "@type": "HowToSupply", name: "Sterile diluent" },
        { "@type": "HowToSupply", name: "Vial labels" },
      ],
      tool: [{ "@type": "HowToTool", name: "Calibrated pipette" }],
      step: RECONSTITUTION_STEPS.map((step, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: step.name,
        text: step.text,
      })),
    },
  ],
};

export default function PeptideCalculatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
