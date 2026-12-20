import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Terms & Conditions | True Science Lab";
const DESCRIPTION =
  "Conditions governing access to True Science Lab, purchaser eligibility, laboratory-only restrictions, billing, and liability.";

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
      intro="These Terms & Conditions establish the binding rules for browsing our storefront, maintaining an account, and purchasing laboratory research peptides from True Science Lab."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Agreement to Terms</h2>
        <p>
          By accessing this website, creating a profile, or submitting an order to True Science Lab (&ldquo;the
          Company,&rdquo; &ldquo;we,&rdquo; or &ldquo;us&rdquo;), you (&ldquo;Purchaser&rdquo; or
          &ldquo;Institution&rdquo;) accept all provisions outlined below. If you disagree with any part of these
          Terms, leave the site immediately and do not place an order.
        </p>
      </div>

      <div>
        <h2>2. Purchaser Qualifications &amp; Laboratory-Only Scope</h2>
        <p>
          All materials offered by True Science Lab are supplied solely for controlled <em>in-vitro</em> experimentation,
          biochemical assays, receptor studies, and analytical calibration. By completing a purchase, you certify that:
        </p>
        <ul>
          <li>You are at least 21 years old and legally competent to enter binding commercial agreements.</li>
          <li>
            You are a trained researcher, laboratory technician, or institutional buyer equipped with proper safety
            infrastructure to handle research reagents.
          </li>
          <li>
            Purchased compounds will be confined strictly to lawful laboratory testing. No True Science Lab material may
            ever be administered to humans or animals, or used as a drug, supplement, food, cosmetic, or diagnostic
            product.
          </li>
          <li>
            You will observe all municipal, state, federal, and international rules governing chemical storage,
            handling, and waste disposal.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Synthesis Quality &amp; Analytical Documentation</h2>
        <p>
          Catalog compounds are prepared via solid-phase peptide synthesis (SPPS) and evaluated using reverse-phase
          HPLC (targeting &ge;99.0% purity) alongside electrospray ionization mass spectrometry (ESI-MS) to verify
          molecular identity.
        </p>
        <p>
          Batch-matched Certificates of Analysis are accessible in our Certificates portal. Each laboratory remains
          responsible for confirming suitability within its specific assay conditions.
        </p>
      </div>

      <div>
        <h2>4. Pricing, Compliance Review &amp; Order Acceptance</h2>
        <p>
          Displayed prices are denominated in US Dollars ($USD) and may change without prior announcement. An automated
          order receipt confirms submission only and does not bind True Science Lab until compliance checks are passed.
        </p>
        <p>
          We reserve the right to decline, hold, or refund any order—including orders linked to residential-only flags,
          unverified purchaser details, catalog pricing errors, or suspected payment fraud. Cleared payment is required
          before dispatch.
        </p>
      </div>

      <div>
        <h2>5. Transit Risk &amp; Arrival Inspection</h2>
        <p>
          Shipments leave our facility in insulated protective mailers with thermal buffers. Ownership and risk of loss
          transfer to the buyer when the parcel is handed to the carrier. Inspect tamper seals, vials, and lot codes
          promptly upon arrival and place materials into -20&deg;C storage without delay.
        </p>
      </div>

      <div>
        <h2>6. Proprietary Rights</h2>
        <p>
          All text, analytical graphics, calculator utilities, brand marks, product photography, and software layouts on
          True Science Lab are our exclusive intellectual property. Automated scraping, mirroring, or unauthorized
          reproduction is prohibited.
        </p>
      </div>

      <div>
        <h2>7. Affiliate &amp; Partner Standards</h2>
        <p>
          Participants in the True Science Lab Partner Network must adhere strictly to FTC disclosure rules and
          Research Use Only (RUO) messaging limits. Any statement implying therapeutic, clinical, or human-use outcomes
          triggers immediate termination and forfeiture of pending commissions.
        </p>
      </div>

      <div>
        <h2>8. Warranty Disclaimer</h2>
        <p>
          All compounds, technical files, and online utilities are furnished &ldquo;as is&rdquo; and &ldquo;as
          available.&rdquo; True Science Lab disclaims all implied warranties, including merchantability, fitness for a
          particular research purpose, and non-infringement.
        </p>
      </div>

      <div>
        <h2>9. Liability Cap &amp; Indemnification</h2>
        <p>
          To the fullest extent allowed by law, True Science Lab is not liable for indirect, incidental, special, or
          consequential damages tied to storage, laboratory handling, or experimental results. Our aggregate liability
          for any claim is strictly limited to the amount paid for the specific batch involved.
        </p>
        <p>
          You agree to defend and indemnify True Science Lab against any claims, penalties, or legal fees resulting from
          improper use, unauthorized resale, or breach of these Terms.
        </p>
      </div>

      <div>
        <h2>10. Governing Law &amp; Severability</h2>
        <p>
          These Terms are governed by the laws of the United States and the state in which True Science Lab operates,
          excluding conflict-of-law principles. If any provision is deemed unenforceable, it shall be narrowed only as
          needed while all remaining terms remain in full force.
        </p>
      </div>
    </LegalPageLayout>
  );
}
