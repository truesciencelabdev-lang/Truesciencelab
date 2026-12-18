import { ShieldAlert } from "lucide-react";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Medical Disclaimer & RUO Compliance | True Science Lab";
const DESCRIPTION =
  "Mandatory Research Use Only notice: True Science Lab compounds are supplied strictly for in-vitro laboratory research and never for human or animal use.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/medical-disclaimer` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/medical-disclaimer`,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/assets/brand/trl-retatrutide-vial.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/trl-retatrutide-vial.png`],
  },
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Compliance Notice"
      title="Medical Disclaimer"
      intro="Please read this mandatory Research Use Only (RUO) compliance disclosure carefully before browsing, ordering, or handling any laboratory compounds from True Science Lab."
      lastUpdated="November 14, 2026"
    >
      {/* Prominent RUO Compliance Alert Box (Midnight Navy matching homepage theme) */}
      <div className="trl-night-surface rounded-2xl p-5 sm:p-6 mb-10 not-prose text-white shadow-[0_18px_40px_-24px_rgba(10,25,48,0.45)]">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-trl-teal">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">
              Mandatory Research Use Only (RUO) Notice
            </h3>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
              Every peptide, lyophilized reagent, and analytical reference material supplied by True Science Lab is
              prepared solely for{" "}
              <strong className="text-white font-semibold">
                in-vitro laboratory studies, cellular assays, receptor modeling, and chromatographic calibration
              </strong>
              . None of our compounds are intended for clinical, medical, human, or veterinary administration.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2>1. Strict Research Use Only (RUO) Classification</h2>
        <p>
          All materials distributed by True Science Lab (&ldquo;the Company&rdquo;) are chemical research reagents
          intended exclusively for <strong>in-vitro laboratory experimentation</strong>. They are{" "}
          <strong>
            not human drugs, compounded medications, dietary supplements, cosmetics, or food products
          </strong>{" "}
          under Section 503A or 503B of the Federal Food, Drug, and Cosmetic Act.
        </p>
        <p>
          Under no circumstances may any True Science Lab reagent be introduced into humans or animals by injection,
          ingestion, inhalation, topical application, or any other biological pathway.
        </p>
      </div>

      <div>
        <h2>2. No FDA Evaluation or Therapeutic Claims</h2>
        <p>
          Materials, molecular summaries, and analytical notes on this storefront have not been reviewed, cleared, or
          approved by the <strong>U.S. Food and Drug Administration (FDA)</strong>, the European Medicines Agency (EMA),
          or any medical regulatory authority.
        </p>
        <p>
          True Science Lab products are not intended to diagnose, treat, cure, mitigate, or prevent any disease,
          metabolic condition, or health disorder.
        </p>
      </div>

      <div>
        <h2>3. Qualified Purchaser Certifications</h2>
        <p>
          Purchases are restricted to qualified adults (&ge;21 years), academic researchers, biotech facilities, and
          contract research organizations (CROs). By submitting an order, you affirm that:
        </p>
        <ul>
          <li>You possess the scientific training and institutional authority to handle biochemical reagents safely.</li>
          <li>
            Your laboratory operates appropriate containment controls, fume hoods, eyewash stations, and chemical waste
            protocols.
          </li>
          <li>
            You will never relabel, market, or resell True Science Lab compounds for consumer, personal, or clinical use.
          </li>
          <li>You accept full legal accountability for adhering to all biosafety and chemical-handling statutes.</li>
        </ul>
      </div>

      <div>
        <h2>4. Laboratory Safety &amp; Assumption of Risk</h2>
        <p>
          Research peptides carry inherent handling risks. Storage, reconstitution, and experimental testing must be
          performed strictly by trained personnel wearing proper{" "}
          <strong>Personal Protective Equipment (PPE)</strong>, including lab coats, nitrile gloves, and safety
          eyewear.
        </p>
        <p>
          The buyer assumes sole responsibility for secure storage, containment, benchtop preparation, and compliant
          disposal of all materials obtained from True Science Lab.
        </p>
      </div>

      <div>
        <h2>5. Reference Information Is Not Medical Advice</h2>
        <p>
          Nothing presented on the True Science Lab website, within research articles, on Certificate of Analysis (COA)
          records, or in support correspondence constitutes medical, clinical, or dosing guidance. Published molecular
          weights, sequence data, and pathway summaries are provided strictly for analytical and academic reference.
        </p>
      </div>

      <div>
        <h2>6. Safety Data &amp; Compliance Support</h2>
        <p>
          If your biosafety officer or compliance team needs Safety Data Sheets (SDS) or batch-matched HPLC/MS files,
          reach us through our <a href="/contact-us">Contact page</a> or email{" "}
          <strong>orders@truesciencelab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
