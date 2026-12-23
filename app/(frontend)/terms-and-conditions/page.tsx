import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Terms & Conditions | True Science Lab";
const DESCRIPTION =
  "True Science Lab terms & conditions: buyer eligibility, laboratory-only use, payment, delivery, and liability.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/terms-and-conditions` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/terms-and-conditions`,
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

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      eyebrow="Terms of Service"
      title="Terms & Conditions"
      intro="When you use this website, hold an account, or order research peptides, you are bound by these Terms &amp; Conditions with True Science Lab."
      lastUpdated="December 23, 2026"
    >
      <div>
        <h2>1. Terms You Accept</h2>
        <p>
          Using this website, opening an account, or placing an order makes these Terms a binding agreement
          between you (“Purchaser” or “Institution”) and True Science Lab (“we,” “us,” or “the Company”). If you
          do not accept every provision, stop using the site at once and do not order.
        </p>
      </div>

      <div>
        <h2>2. Eligible Buyers &amp; Laboratory-Only Use</h2>
        <p>
          The only permitted use of True Science Lab materials is controlled <em>in-vitro</em> testing,
          analytical calibration, receptor studies, and biochemical assays. With each purchase, you certify that:
        </p>
        <ul>
          <li>You have reached 21 years of age and can lawfully make binding commercial contracts.</li>
          <li>
            Your role is institutional buyer, laboratory technician, or trained researcher, with proper safety
            facilities for handling research reagents.
          </li>
          <li>
            You will use compounds only in lawful laboratory testing. You will never give them to humans or animals by
            any route, or use them as a drug, cosmetic, food, supplement, or diagnostic product.
          </li>
          <li>
            Your storage, handling, and disposal of chemicals will follow every applicable local, state,
            federal, and international rule.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Product Testing &amp; Published Certificates</h2>
        <p>
          Peptides are typically made by solid-phase peptide synthesis (SPPS). Reverse-phase HPLC measures purity
          against a ≥99.0% target, and mass spectrometry with electrospray ionization (ESI-MS) checks molecular
          mass.
        </p>
        <p>
          Published Certificates of Analysis appear in our Certificates portal. Laboratories remain responsible for
          confirming that a compound suits their own assay conditions.
        </p>
      </div>

      <div>
        <h2>4. Prices, Order Review &amp; Acceptance</h2>
        <p>
          All prices are in US Dollars ($USD), subject to change without notice. An automated receipt shows only that
          your order was submitted; True Science Lab is bound only once compliance checks pass.
        </p>
        <p>
          Any order may be declined, held, or refunded at our discretion, including for suspected payment fraud,
          catalog pricing errors, unverified purchaser details, or a residential-only flag. We dispatch only after
          payment clears.
        </p>
      </div>

      <div>
        <h2>5. Risk in Transit &amp; Inspection</h2>
        <p>
          Parcels leave us in insulated packaging with cooling gel packs. Once the carrier takes a parcel, risk of loss
          and ownership pass to you. On arrival, promptly check lot codes, vials, and tamper seals, then move
          lyophilized vials to -20°C storage at once.
        </p>
      </div>

      <div>
        <h2>6. Content Ownership</h2>
        <p>
          Text, software layouts, product photography, brand marks, calculators, and analytical graphics on this site
          are the Company’s exclusive intellectual property. Automated scraping or mirroring, and copying without
          permission, are prohibited.
        </p>
      </div>

      <div>
        <h2>7. Affiliate Program Conduct</h2>
        <p>
          Partner Network members must strictly follow FTC disclosure rules and True Science Lab limits on Research Use
          Only (RUO) wording. Statements may not suggest human-use, clinical, or therapeutic results; breach means
          immediate termination and forfeited pending commissions.
        </p>
      </div>

      <div>
        <h2>8. Warranties Excluded</h2>
        <p>
          True Science Lab supplies all compounds, online utilities, and technical files “as available” and “as is.”
          Every implied warranty is disclaimed, including non-infringement, merchantability, and fitness for a
          particular research purpose.
        </p>
      </div>

      <div>
        <h2>9. Liability Limit &amp; Indemnity</h2>
        <p>
          To the fullest extent the law allows, True Science Lab accepts no liability for consequential, special,
          incidental, or indirect damages connected with storage, handling in the laboratory, or experimental results.
          Our total liability for any claim cannot exceed what you paid for the batch concerned.
        </p>
        <p>
          You will indemnify and defend True Science Lab against all legal fees, penalties, or claims arising from
          breach of these Terms, unauthorized resale, or improper use.
        </p>
      </div>

      <div>
        <h2>10. Law &amp; Unenforceable Terms</h2>
        <p>
          United States law and the law of the state where True Science Lab operates govern these Terms, without
          regard to conflict-of-law principles. Any provision found unenforceable is narrowed only as far as
          necessary, and every other term continues in full force.
        </p>
      </div>
    </LegalPageLayout>
  );
}
