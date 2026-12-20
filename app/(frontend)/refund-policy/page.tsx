import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Refund & Return Policy | True Science Lab";
const DESCRIPTION =
  "True Science Lab guidelines for transit-damage replacements, unopened vial RMAs, pre-dispatch cancellations, and refund processing.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/refund-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/refund-policy`,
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

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Order Assurance"
      title="Refund & Return Policy"
      intro="Because lyophilized research compounds depend on unbroken cold-chain custody and factory-sealed closures, True Science Lab maintains strict quality controls governing returns, replacements, and cancellations."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Seal Integrity &amp; Custody Controls</h2>
        <p>
          True Science Lab supplies precision reagents strictly for analytical work. Once a vial exits our controlled
          facility, ambient heat spikes, handling, or broken seals can alter chemical stability. Consequently,{" "}
          <strong>opened, unsealed, or reconstituted vials are never eligible for return</strong>.
        </p>
        <p>
          This policy guarantees that every shipment you receive comes directly from verified inventory and is never
          restocked from an unmonitored location.
        </p>
      </div>

      <div>
        <h2>2. Damaged, Compromised, or Mis-Shipped Parcels (7-Day Guarantee)</h2>
        <p>
          If an order arrives with shattered glass, damaged crimp caps, missing items, or an incorrect compound, True
          Science Lab will provide a free replacement or full refund:
        </p>
        <ul>
          <li>
            <strong>Notification Window:</strong> Contact our support team within <strong>7 calendar days</strong> of
            delivery via our <a href="/contact-us">Contact page</a>.
          </li>
          <li>
            <strong>Required Documentation:</strong> Share your order ID, a short summary, and clear photographs of the
            outer carton, damaged vial(s), and printed batch label.
          </li>
          <li>
            <strong>Resolution:</strong> After verification, we will send a priority replacement at no charge or return
            100% of your payment to the original card.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Unopened Vial Returns &amp; RMA Authorization (14-Day Window)</h2>
        <p>
          For ordering errors involving completely unopened items, returns may be approved under these terms:
        </p>
        <ul>
          <li>The return request is submitted within <strong>14 calendar days</strong> of carrier delivery.</li>
          <li>
            Every vial retains its intact tamper-evident cap, unpunctured stopper, and original protective packaging.
          </li>
          <li>
            An approved <strong>Return Merchandise Authorization (RMA)</strong> number must be issued before shipping.
            Parcels returned without an RMA cannot be processed or credited.
          </li>
          <li>
            Accepted unopened returns enter quarantine review and carry a 15% restocking and handling fee. Sender pays
            return insulated shipping postage.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Cancellations Prior to Dispatch</h2>
        <p>
          Orders may be canceled for a full 100% refund at any point <strong>before thermal pack-out and courier
          handoff</strong>. Once a parcel enters insulated packing or carrier transit, it cannot be pulled back and
          follows the return rules above. For urgent requests, include &ldquo;URGENT CANCELLATION&rdquo; in your
          subject line.
        </p>
      </div>

      <div>
        <h2>5. Exclusions &amp; Non-Refundable Items</h2>
        <p>Credits and replacements are not granted in the following cases:</p>
        <ul>
          <li>Vials with removed flip caps, pierced stoppers, or powder mixed into diluent or solvent.</li>
          <li>Loss of potency caused by improper storage after arrival (such as failing to store at -20&deg;C).</li>
          <li>Custom-synthesized peptide orders, unless independent HPLC analysis falls below our &ge;99% spec.</li>
          <li>Delays resulting from international customs inspections, import holds, or incorrect checkout addresses.</li>
          <li>Initial shipping charges, unless the delivery issue stemmed from our fulfillment error.</li>
        </ul>
      </div>

      <div>
        <h2>6. Refund Posting Window</h2>
        <p>
          Approved refunds are issued promptly to your original payment method once inspection is complete. Depending on
          your bank or card network, credits typically appear within <strong>5 to 10 business days</strong>.
        </p>
      </div>

      <div>
        <h2>7. Support &amp; RMA Requests</h2>
        <p>
          To report transit damage, request an RMA, or confirm lot records, contact our team through the{" "}
          <a href="/contact-us">Contact page</a> or email <strong>orders@truesciencelab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
