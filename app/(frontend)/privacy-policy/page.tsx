import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Privacy Policy & Data Protection | True Science Lab";
const DESCRIPTION =
  "How True Science Lab collects, secures, and manages researcher profiles, laboratory orders, and storefront telemetry.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/privacy-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/privacy-policy`,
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Data Governance"
      title="Privacy Policy"
      intro="True Science Lab values the privacy of every laboratory, university team, and independent investigator we serve. This policy details which records we gather, the reasons we keep them, and the safeguards protecting them."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Data Minimization Standard</h2>
        <p>
          As a United States supplier of research-grade peptide compounds, True Science Lab requests only the details
          required to verify purchaser eligibility, dispatch insulated parcels, maintain lot-level traceability, and
          meet commercial and chemical distribution obligations.
        </p>
      </div>

      <div>
        <h2>2. Categories of Records Collected</h2>
        <p>Depending on how you use our storefront, we may process the following information:</p>
        <ul>
          <li>
            <strong>Profile &amp; Organization Details:</strong> Full name, laboratory or academic institution,
            department, contact email, telephone number, and hashed authentication credentials.
          </li>
          <li>
            <strong>Fulfillment &amp; Billing Data:</strong> Delivery address, billing details, ordered compound
            identifiers, vial quantities, and payment gateway tokens. Card numbers are processed solely by PCI-DSS
            Level 1 payment providers and never touch True Science Lab servers.
          </li>
          <li>
            <strong>Technical Support Inquiries:</strong> Emails or form submissions concerning batch Certificates of
            Analysis, transit conditions, or analytical documentation.
          </li>
          <li>
            <strong>Partner Program Records:</strong> Payout preferences, required tax forms, referral tracking logs,
            and commission history for approved affiliates.
          </li>
          <li>
            <strong>Session &amp; Device Signals:</strong> IP address, browser version, device type, referral URL, and
            strictly necessary cookies that preserve cart and sign-in state.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Purpose of Processing</h2>
        <p>We apply collected records exclusively to run our laboratory supply operations and compliance checks:</p>
        <ul>
          <li>Confirming minimum age (&ge;21 years) and qualified researcher status before order release.</li>
          <li>Preparing, labeling, and tracking cold-buffered shipments from our facility to your bench.</li>
          <li>Preserving batch-level chain of custody and rapid lot-notification readiness.</li>
          <li>Calculating eligible affiliate payouts within the 30-day attribution period.</li>
          <li>Preventing payment fraud, chargeback abuse, and unauthorized consumer orders.</li>
          <li>Delivering order confirmations, carrier tracking alerts, and updated COA notices.</li>
        </ul>
      </div>

      <div>
        <h2>4. Cookies &amp; Diagnostic Tools</h2>
        <p>
          Our storefront uses lightweight cookies and local browser storage to keep core shopping features working and
          measure site reliability:
        </p>
        <ul>
          <li>
            <strong>Strictly Necessary Cookies:</strong> Keep your account authenticated, remember cart items, and
            support secure checkout steps.
          </li>
          <li>
            <strong>Partner Attribution Storage:</strong> Stores valid referral codes for up to 30 days to credit
            qualifying orders without following you across external websites.
          </li>
          <li>
            <strong>Performance Analytics:</strong> We rely on the two measurement services below to spot technical
            issues and improve navigation. We do not sell data to third-party ad networks.
          </li>
        </ul>
        <h3>Google Analytics</h3>
        <p>
          Google Analytics records page visits, traffic sources, and broad device or regional trends. Sensitive query
          parameters—such as single-use order access tokens—are removed before URLs are logged.
        </p>
        <h3>Microsoft Clarity</h3>
        <p>
          Microsoft Clarity generates aggregated heatmaps and interaction replays so we can fix interface friction. A
          session capture may record:
        </p>
        <ul>
          <li>Page paths visited and navigation flow.</li>
          <li>Cursor movement, clicks, taps, scroll depth, and time on page.</li>
          <li>Rendered layout structure and non-sensitive UI interactions.</li>
          <li>Browser, screen size, operating system, and general region.</li>
          <li>A returning-visit cookie identifier set by Microsoft.</li>
        </ul>
        <p>
          Because session replays reflect individual visits, Clarity is disabled across account, checkout, order
          confirmation, sign-in, registration, password-reset, admin, affiliate, and military verification routes, and
          sensitive header fields remain masked.
        </p>
      </div>

      <div>
        <h2>5. Restricted Disclosure to Service Partners</h2>
        <p>
          <strong>True Science Lab never sells, leases, or trades customer data to brokers or outside advertisers.</strong>{" "}
          Information is shared only with vetted operational partners under strict confidentiality:
        </p>
        <ul>
          <li>Parcel carriers (including FedEx and UPS) solely to complete physical delivery.</li>
          <li>PCI-compliant payment processors to authorize and settle transactions.</li>
          <li>Email delivery services for receipts, tracking updates, and password recovery links.</li>
          <li>
            Government or regulatory bodies only when compelled by a valid subpoena, court order, or statutory mandate.
          </li>
        </ul>
        <p>
          Metrics gathered independently by Google Analytics and Microsoft Clarity are subject to Google&apos;s and
          Microsoft&apos;s own privacy notices.
        </p>
      </div>

      <div>
        <h2>6. Encryption &amp; Record Retention</h2>
        <p>
          Every page on True Science Lab is served over 256-bit TLS encryption, backed by role-restricted database
          access and multi-factor authentication for staff. Order logs are retained only for the duration required by
          tax, audit, and lot-traceability rules, then purged or anonymized.
        </p>
      </div>

      <div>
        <h2>7. Managing Your Privacy Rights</h2>
        <p>
          Subject to applicable regional statutes (such as GDPR, CCPA/CPRA, and state privacy laws), you may request:
        </p>
        <ul>
          <li>A structured copy of the personal records associated with your account.</li>
          <li>Updates or corrections to inaccurate contact or shipping details.</li>
          <li>Deletion of your profile, excluding records we must retain for completed chemical orders.</li>
          <li>Removal from optional laboratory update or announcement emails at any time.</li>
        </ul>
        <p>
          To exercise any of these rights, submit a request through our <a href="/contact-us">Contact page</a> or
          write to <strong>orders@truesciencelab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
