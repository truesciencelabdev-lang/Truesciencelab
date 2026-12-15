import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Privacy Policy & Data Stewardship | TRL Research";
const DESCRIPTION =
  "How TRL Research gathers, protects, and manages researcher account records, laboratory orders, and analytical telemetry.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/privacy-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/privacy-policy`,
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Data Governance"
      title="Privacy Policy"
      intro="TRL Research respects the confidentiality of every laboratory, academic institution, and independent investigator we supply. This notice explains what records we collect, why we retain them, and how they are safeguarded across our platform."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Our Approach to Data Minimization</h2>
        <p>
          As a United States provider of analytical peptide reagents, TRL Research collects only the information needed to confirm
          researcher eligibility, dispatch temperature-buffered shipments, preserve batch-level lot traceability, and satisfy
          applicable commercial and chemical distribution laws.
        </p>
      </div>

      <div>
        <h2>2. Information We Collect</h2>
        <p>Depending on how you interact with TRL Research, we process the following categories of records:</p>
        <ul>
          <li>
            <strong>Account &amp; Institutional Details:</strong> Name, laboratory or academic affiliation, department, professional
            email address, phone number, and encrypted sign-in credentials.
          </li>
          <li>
            <strong>Order &amp; Fulfillment Records:</strong> Laboratory shipping destination, billing details, requested compound
            SKUs, vial specifications, and payment authorization tokens. Full payment card numbers are handled exclusively by
            PCI-DSS Level 1 payment processors and are never stored on TRL Research servers.
          </li>
          <li>
            <strong>Scientific &amp; Support Correspondence:</strong> Messages regarding lot-specific Certificates of Analysis,
            cold-chain transit questions, and technical documentation requests.
          </li>
          <li>
            <strong>Affiliate &amp; Partner Records:</strong> Payout destination details, applicable tax identifiers, referral
            attribution logs, and commission settlement history.
          </li>
          <li>
            <strong>Technical &amp; Session Telemetry:</strong> IP address, browser metadata, device class, referring page, and
            essential session cookies required to keep your cart and account signed in.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. How We Use Collected Information</h2>
        <p>TRL Research uses your records strictly for operational fulfillment and regulatory compliance:</p>
        <ul>
          <li>Confirming age eligibility (&ge;21 years) and research credentials prior to order release.</li>
          <li>Assembling, labeling, and tracking cold-chain laboratory parcels from dispatch to receipt.</li>
          <li>Maintaining lot-level chain-of-custody logs and batch recall readiness.</li>
          <li>Crediting eligible partner commissions within the 30-day referral attribution window.</li>
          <li>Detecting fraudulent transactions, payment abuse, or unauthorized non-laboratory orders.</li>
          <li>Sending essential order confirmations, tracking notices, and COA documentation updates.</li>
        </ul>
      </div>

      <div>
        <h2>4. Cookies &amp; Site Analytics</h2>
        <p>
          TRL Research relies on cookies and browser storage to operate core storefront features and evaluate site performance:
        </p>
        <ul>
          <li>
            <strong>Essential Functional Cookies:</strong> Preserve active sign-in sessions, shopping cart state, and secure
            checkout progression.
          </li>
          <li>
            <strong>Referral Attribution Storage:</strong> Retains partner referral codes for up to 30 days to credit eligible
            orders without tracking external browsing outside TRL Research.
          </li>
          <li>
            <strong>Measurement &amp; Diagnostics:</strong> We use the two analytics tools outlined below to understand site
            reliability and navigation patterns. We do not participate in third-party ad-retargeting networks.
          </li>
        </ul>
        <h3>Google Analytics</h3>
        <p>
          Google Analytics logs page views, referral sources, and aggregate device, browser, and regional metrics. Sensitive
          query parameters—including single-use order receipt access tokens—are stripped before URLs are transmitted.
        </p>
        <h3>Microsoft Clarity (Session Replay &amp; Heatmaps)</h3>
        <p>
          Microsoft Clarity captures interaction heatmaps and session replays to help us identify layout friction. A session
          recording may log:
        </p>
        <ul>
          <li>Visited URLs and page navigation sequence.</li>
          <li>Pointer movement, clicks, taps, scroll depth, and time spent per view.</li>
          <li>Rendered page layout and non-masked form input interactions.</li>
          <li>Device type, viewport dimensions, browser, OS, and approximate geographic region.</li>
          <li>A returning-visitor identifier assigned by Microsoft.</li>
        </ul>
        <p>
          Because session replays reconstruct an individual visit, they are not anonymous. To protect private records, Clarity
          is completely disabled on account, checkout, order confirmation, login, registration, password-reset, admin, partner,
          and military verification pages, and sensitive header elements are explicitly masked.
        </p>
      </div>

      <div>
        <h2>5. Third-Party Sharing &amp; Confidentiality</h2>
        <p>
          <strong>TRL Research never sells, rents, or trades researcher information to data brokers or external marketers.</strong>{" "}
          Records are shared strictly with vetted infrastructure partners bound by confidentiality obligations:
        </p>
        <ul>
          <li>Domestic and international couriers (such as FedEx and UPS) strictly for parcel delivery.</li>
          <li>PCI-compliant payment processors for transaction settlement.</li>
          <li>Transactional email providers for order receipts, tracking alerts, and password recovery.</li>
          <li>
            Regulatory or law enforcement authorities only when legally required by valid subpoena, court order, or statutory
            compliance mandate.
          </li>
        </ul>
        <p>
          Analytics data collected directly by Google Analytics and Microsoft Clarity is governed by Google&apos;s and
          Microsoft&apos;s respective privacy policies.
        </p>
      </div>

      <div>
        <h2>6. Security Controls &amp; Retention</h2>
        <p>
          All traffic across TRL Research is protected with 256-bit TLS encryption, strict database access controls, and
          multi-factor authentication for internal staff. Order records are kept only as long as necessary to fulfill tax,
          warranty, and batch-traceability obligations, after which they are securely deleted or anonymized.
        </p>
      </div>

      <div>
        <h2>7. Your Privacy Rights</h2>
        <p>
          Depending on your jurisdiction (including GDPR, CCPA/CPRA, and comparable state laws), you may request:
        </p>
        <ul>
          <li>Access to and a portable copy of the personal data we hold for your account.</li>
          <li>Correction of inaccurate contact or institutional shipping details.</li>
          <li>Deletion of your profile, subject to mandatory legal retention for completed chemical orders.</li>
          <li>Opt-out from optional research updates or promotional emails at any time.</li>
        </ul>
        <p>
          To submit a privacy request, reach out via our <a href="/contact-us">Contact page</a> or email{" "}
          <strong>orders@trlresearch.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
