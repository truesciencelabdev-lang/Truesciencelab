import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Privacy Policy & Personal Data | True Science Lab";
const DESCRIPTION =
  "True Science Lab privacy policy: account, order, and site data we collect, use, and protect.";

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
      eyebrow="Personal Data"
      title="Privacy Policy"
      intro="Laboratories, university groups, and individual researchers all give us information when they order. Below, we set out what True Science Lab collects, why each record is needed, and how it is kept secure."
      lastUpdated="December 23, 2026"
    >
      <div>
        <h2>1. Limits on Collection</h2>
        <p>
          US-based True Science Lab sells peptide compounds for laboratory research. We ask only for information
          needed to have buyers confirm eligibility, ship insulated parcels, trace lots, and satisfy commercial and
          chemical distribution rules.
        </p>
      </div>

      <div>
        <h2>2. What Our Records Contain</h2>
        <p>The details we process depend on which parts of this site you use:</p>
        <ul>
          <li>
            <strong>Account &amp; Laboratory Details:</strong> Name, email, phone, hashed password, optional
            institution; for military discounts, service branch and ID photo.
          </li>
          <li>
            <strong>Order &amp; Payment Records:</strong> Shipping and billing addresses, compounds and
            quantities ordered, and tokens from the payment gateway. PCI-DSS Level 1 providers handle all card
            numbers, which never reach True Science Lab servers.
          </li>
          <li>
            <strong>Support Messages Received:</strong> Your emails and contact form entries about lot
            certificates, delivery conditions, or analytical records.
          </li>
          <li>
            <strong>Affiliate Program Data:</strong> Payout details, commission history, and orders credited through
            each approved partner&apos;s code at checkout.
          </li>
          <li>
            <strong>Browser &amp; Device Data:</strong> Your IP address, browser, device type, and referring page;
            sign-in, age and order-access cookies; and a browser-stored cart.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Permitted Data Uses</h2>
        <p>Supplying laboratories and meeting our compliance duties are the only reasons we use data:</p>
        <ul>
          <li>Requiring buyer-confirmed age (≥21 years) and research or purchasing role before sale.</li>
          <li>Packing insulated orders, printing their labels, and following parcels to your laboratory.</li>
          <li>Keeping lot history traceable and alerting affected buyers quickly.</li>
          <li>Working out affiliate commission from codes entered at checkout.</li>
          <li>Stopping payment fraud, false chargebacks, and unauthorized consumer buying.</li>
          <li>Emailing order confirmations, tracking links, and news of updated COAs.</li>
        </ul>
      </div>

      <div>
        <h2>4. Cookies &amp; Site Analytics</h2>
        <p>
          Cookies and data saved in your browser keep ordering and sign-in working and help us measure site
          reliability:
        </p>
        <ul>
          <li>
            <strong>Required Site Cookies:</strong> Remember sign-in, age confirmation and order access; your
            cart uses browser storage.
          </li>
          <li>
            <strong>Partner Code Credit:</strong> A partner code entered at checkout is saved with that
            order. Our affiliate program sets no referral cookie.
          </li>
          <li>
            <strong>Usage Statistics:</strong> The two services described next help us find faults and
            simplify navigation. No data is sold to third-party ad networks.
          </li>
        </ul>
        <h3>Google Analytics</h3>
        <p>
          Reports cover page visits, traffic origins, and general device or regional patterns. Sensitive query
          parameters, including order access tokens, are stripped before any URL is logged.
        </p>
        <h3>Microsoft Clarity</h3>
        <p>
          Clarity creates heatmaps and session recordings so we can improve pages. A recording is not anonymous and
          may include:
        </p>
        <ul>
          <li>The pages opened, in visit order.</li>
          <li>Pointer movement, clicks, taps, scrolling, and time per page.</li>
          <li>Displayed page structure and non-sensitive interface use.</li>
          <li>Broad region, browser, operating system, and display size.</li>
          <li>Microsoft&apos;s cookie ID for recognizing repeat visits.</li>
        </ul>
        <p>
          As replays show individual visits, Clarity does not start on sign-in, registration, password-reset,
          checkout, order confirmation, account, affiliate dashboard, military verification, or admin pages, where
          text is also masked.
        </p>
      </div>

      <div>
        <h2>5. Who Receives Your Information</h2>
        <p>
          <strong>We never sell, lease, or trade customer data to outside advertisers or data brokers.</strong>{" "}
          Only the vetted partners below receive information, each under strict confidentiality:
        </p>
        <ul>
          <li>FedEx, UPS, and similar parcel carriers, only so they can deliver.</li>
          <li>PCI-compliant processors, for approving and settling your payments.</li>
          <li>Email providers that send receipts, tracking links, and password reset messages.</li>
          <li>
            Regulators and government agencies, but only where a court order, statute, or valid subpoena requires it.
          </li>
        </ul>
        <p>
          Google and Microsoft apply their own privacy notices to the metrics Microsoft Clarity and Google
          Analytics collect independently.
        </p>
      </div>

      <div>
        <h2>6. Security &amp; Retention Periods</h2>
        <p>
          All pages on this site load over encrypted HTTPS (TLS), and staff can open the database only as far as
          their role allows. We keep order records for the time that tax, audit, and lot-traceability rules require,
          and no longer.
        </p>
      </div>

      <div>
        <h2>7. Your Personal Data Rights</h2>
        <p>
          Under applicable privacy laws, including GDPR, CCPA/CPRA, and those of individual states, you may request:
        </p>
        <ul>
          <li>Your account&apos;s personal records, supplied to you as a structured copy.</li>
          <li>Correction of wrong or outdated contact and shipping details.</li>
          <li>Erasure of your profile, except completed chemical order records we must keep.</li>
          <li>An end to optional news or announcement emails at any time.</li>
        </ul>
        <p>
          You can make each of these privacy requests by using our <a href="/contact-us">contact form</a> or
          emailing <strong>orders@truesciencelab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
