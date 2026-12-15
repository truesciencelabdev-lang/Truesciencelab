import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Terms & Conditions | TRL Research";
const DESCRIPTION =
  "Terms governing access to TRL Research, researcher eligibility, laboratory-only use restrictions, payments, and legal liability.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/terms-and-conditions` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/terms-and-conditions`,
    siteName: "TRL Research",
    type: "website",
    images: [{ url: `${siteUrl}/assets/axiom-about-lab.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/axiom-about-lab.jpg`],
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      eyebrow="Terms of Service"
      title="Terms & Conditions"
      intro="These Terms & Conditions govern all browsing, account creation, institutional purchasing, and use of research-grade peptide compounds supplied through the TRL Research platform."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By visiting, registering on, or placing an order with TRL Research (&ldquo;TRL Research,&rdquo; &ldquo;we,&rdquo; or
          &ldquo;our&rdquo;), you (&ldquo;Purchaser,&rdquo; &ldquo;Researcher,&rdquo; or &ldquo;Institution&rdquo;) agree to be
          legally bound by these Terms &amp; Conditions. If you do not agree with every provision below, you must discontinue
          using this site and refrain from ordering any materials.
        </p>
      </div>

      <div>
        <h2>2. Eligibility &amp; Research-Only Restriction</h2>
        <p>
          TRL Research supplies compounds exclusively for controlled <em>in-vitro</em> laboratory research, academic assays, receptor
          binding studies, and analytical calibration. By ordering from TRL Research, you represent and warrant that:
        </p>
        <ul>
          <li>You are at least 21 years of age and legally authorized to enter into binding contracts.</li>
          <li>
            You are a qualified investigator, laboratory professional, or accredited institution equipped with proper safety
            controls and training to handle biochemical reagents.
          </li>
          <li>
            Every compound purchased will be used solely for lawful laboratory experimentation. Under no circumstances may any
            TRL Research product be administered to humans or animals, or used as a drug, food, cosmetic, or diagnostic agent.
          </li>
          <li>
            You will comply with all local, state, federal, and international regulations governing chemical possession and
            disposal.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Analytical Standards &amp; Batch COAs</h2>
        <p>
          TRL Research compounds are produced via automated solid-phase peptide synthesis (SPPS) and screened through reverse-phase
          HPLC (minimum purity threshold of &ge;99.0%) and electrospray ionization mass spectrometry (ESI-MS) for molecular
          weight confirmation.
        </p>
        <p>
          Lot-specific Certificates of Analysis are published in our Certificates directory for reference. Researchers remain
          responsible for verifying suitability within their own laboratory protocols.
        </p>
      </div>

      <div>
        <h2>4. Pricing, Verification &amp; Order Acceptance</h2>
        <p>
          All catalog prices are listed in US Dollars ($USD) and may be updated without prior notice. Order confirmation emails
          acknowledge receipt of your request and do not constitute final acceptance until compliance screening is complete.
        </p>
        <p>
          TRL Research reserves the right to cancel or refund any order at our discretion, including orders flagged for non-laboratory
          addresses, unverified credentials, pricing errors, or suspected payment fraud. Full settlement is required prior to
          cold-chain dispatch.
        </p>
      </div>

      <div>
        <h2>5. Shipping Risk &amp; Receiving Inspection</h2>
        <p>
          Orders ship in insulated protective packaging with cooling packs. Title and risk of loss pass to the purchaser upon
          handoff to the carrier. You agree to inspect seals, vials, and lot numbers promptly on arrival and transfer items to
          -20&deg;C storage without delay.
        </p>
      </div>

      <div>
        <h2>6. Intellectual Property</h2>
        <p>
          All content published on TRL Research—including analytical charts, calculator tools, technical documentation, trademarks,
          photography, and site design—belongs exclusively to TRL Research. Automated scraping, unauthorized reproduction, or brand
          imitation is strictly prohibited.
        </p>
      </div>

      <div>
        <h2>7. Partner &amp; Affiliate Compliance</h2>
        <p>
          Members of the TRL Research Partner Network must strictly follow FTC disclosure rules and Research Use Only (RUO)
          messaging standards. Any promotion claiming human therapeutic, clinical, or off-label benefits will result in immediate
          program removal and forfeiture of unpaid commissions.
        </p>
      </div>

      <div>
        <h2>8. Disclaimer of Warranties</h2>
        <p>
          All materials, analytical files, and site tools are provided strictly on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis. TRL Research disclaims all implied warranties, including merchantability, fitness for a specific
          experimental application, and non-infringement.
        </p>
      </div>

      <div>
        <h2>9. Limitation of Liability &amp; Indemnification</h2>
        <p>
          To the maximum extent permitted by law, TRL Research and its personnel shall not be liable for indirect, incidental,
          consequential, or punitive damages arising from compound storage, laboratory handling, or experimental outcomes. Total
          liability for any claim is strictly capped at the purchase price paid for the specific lot at issue.
        </p>
        <p>
          You agree to indemnify and hold TRL Research harmless from any claims, losses, or legal costs resulting from misuse,
          unauthorized resale, or violation of these Terms.
        </p>
      </div>

      <div>
        <h2>10. Governing Law &amp; Severability</h2>
        <p>
          These Terms are governed by the laws of the United States and the state in which TRL Research operates, without regard to
          conflict-of-law rules. If any clause is held unenforceable, it will be narrowed to the minimum extent required while
          the remaining provisions stay in full effect.
        </p>
      </div>
    </LegalPageLayout>
  );
}
