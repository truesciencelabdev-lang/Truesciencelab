import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Refund, Return & Replacement Policy | TRL Research";
const DESCRIPTION =
  "TRL Research policy covering damaged-in-transit replacements, unopened vial RMAs, pre-dispatch cancellations, and refund timelines.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/refund-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/refund-policy`,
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

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Order Assurance"
      title="Refund & Return Policy"
      intro="Because lyophilized research peptides require unbroken cold-chain custody and seal integrity, TRL Research enforces strict quality controls on returns, replacements, and order cancellations."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Chain-of-Custody &amp; Seal Integrity</h2>
        <p>
          TRL Research manufactures analytical-grade reagents strictly for laboratory research. Once a vial leaves our controlled
          custody, external temperature swings, handling, or seal tampering compromise chemical sterility and lot reliability.
          Accordingly, <strong>opened, unsealed, or reconstituted vials cannot be returned under any circumstances</strong>.
        </p>
        <p>
          This safeguard ensures that every vial dispatched from our facility is freshly synthesized and never restocked from
          an unverified environment.
        </p>
      </div>

      <div>
        <h2>2. Damaged, Compromised, or Incorrect Orders (7-Day Guarantee)</h2>
        <p>
          If your shipment arrives with cracked borosilicate glass, compromised stoppers, missing units, or an item that does
          not match your order manifest, TRL Research will issue a complimentary replacement or full refund:
        </p>
        <ul>
          <li>
            <strong>Reporting Window:</strong> Notify our support team within <strong>7 calendar days</strong> of courier
            delivery through our <a href="/contact-us">Contact page</a>.
          </li>
          <li>
            <strong>Verification Photos:</strong> Include your order number, a brief description, and clear photos showing the
            shipping carton, affected vial(s), and printed batch lot label.
          </li>
          <li>
            <strong>Prompt Resolution:</strong> Following review, we will dispatch an expedited replacement at zero cost or
            credit 100% back to your original payment method.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Unopened Vial Returns &amp; RMA Process (14-Day Window)</h2>
        <p>
          If an order was placed in error, completely unopened vials may qualify for return under the following conditions:
        </p>
        <ul>
          <li>The return request is logged within <strong>14 calendar days</strong> of delivery.</li>
          <li>
            All vials remain factory-sealed with tamper-evident caps intact, stoppers unpunctured, and original thermal
            packaging preserved.
          </li>
          <li>
            You obtain an approved <strong>Return Merchandise Authorization (RMA)</strong> number prior to shipping. Unauthorized
            returns arriving without an RMA cannot be accepted or refunded.
          </li>
          <li>
            Approved returns of unopened reagents undergo quarantine inspection and incur a 15% restocking and disposal
            assessment. Return cold-pack courier postage is the responsibility of the sender.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Pre-Dispatch Order Cancellations</h2>
        <p>
          You may cancel an order for a full 100% refund any time <strong>before thermal packing assembly and courier handoff</strong>.
          Once a parcel enters insulated pack-out or carrier transit, it can no longer be intercepted and is governed by the
          return terms above. For urgent cancellations, contact us immediately with &ldquo;URGENT CANCELLATION&rdquo; in your
          message subject.
        </p>
      </div>

      <div>
        <h2>5. Non-Refundable Cases</h2>
        <p>Refunds and replacements are not available in the following situations:</p>
        <ul>
          <li>Vials with removed flip-off caps, punctured stoppers, or powder dissolved in bacteriostatic water or solvent.</li>
          <li>Degradation caused by improper post-delivery storage (such as leaving vials unrefrigerated instead of at -20&deg;C).</li>
          <li>Bespoke custom-synthesized sequences, unless independent analytical purity falls below our &ge;99% guarantee.</li>
          <li>Transit delays caused by international customs holds, regulatory seizures, or inaccurate checkout addresses.</li>
          <li>Original shipping fees, unless the shipment failure resulted from an error on our part.</li>
        </ul>
      </div>

      <div>
        <h2>6. Refund Settlement Timeline</h2>
        <p>
          Once a qualifying return passes inspection or a refund is approved, credits are initiated immediately to your original
          payment method. Depending on your card issuer or bank, funds typically post within <strong>5 to 10 business days</strong>.
        </p>
      </div>

      <div>
        <h2>7. Support &amp; Lot Assistance</h2>
        <p>
          For assistance with damaged parcels, RMA approvals, or batch documentation, reach our scientific support desk via the{" "}
          <a href="/contact-us">Contact page</a> or email <strong>orders@trlresearch.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
