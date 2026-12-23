import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Return & Refund Policy | True Science Lab";
const DESCRIPTION =
  "True Science Lab refund policy: unopened returns, RMA numbers, transit damage, replacements, and order cancellations.";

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
      eyebrow="Order Returns"
      title="Return &amp; Refund Policy"
      intro="Lyophilized compounds keep best in factory-sealed vials under proper storage. True Science Lab therefore sets firm limits on returns, replacements, and order cancellations."
      lastUpdated="December 23, 2026"
    >
      <div>
        <h2>1. Vial Seals &amp; Storage History</h2>
        <p>
          True Science Lab reagents are for analytical work only. After a vial leaves our facility, heat, handling,
          or a broken seal can alter the compound. For that reason,{" "}
          <strong>no opened, unsealed, or reconstituted vial can ever be returned</strong>.
        </p>
        <p>
          Refusing these vials protects later buyers, because we cannot confirm how an opened compound was stored or
          handled outside our facility.
        </p>
      </div>

      <div>
        <h2>2. Damaged, Missing, or Incorrect Items (7-Day Reporting)</h2>
        <p>
          Broken glass, a damaged crimp cap, a missing item, or the wrong compound entitles you to a free replacement
          or a full refund when reported as follows:
        </p>
        <ul>
          <li>
            <strong>Reporting Deadline:</strong> Notify us within <strong>7 calendar days</strong> of
            delivery, by email or <a href="/contact-us">contact form</a>.
          </li>
          <li>
            <strong>Supporting Evidence:</strong> Email the order number, a summary, and clear photos of the outer
            box, vial(s), and lot label to orders@truesciencelab.com.
          </li>
          <li>
            <strong>Remedy:</strong> Once a claim is confirmed, we send a free priority replacement or a 100%
            refund to the original payment method.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Unopened Returns &amp; RMA Numbers (14-Day Limit)</h2>
        <p>
          Fully unopened items ordered by mistake may be approved for return on these conditions:
        </p>
        <ul>
          <li>You ask for the return within <strong>14 calendar days</strong> after delivery.</li>
          <li>
            All vials have an unbroken tamper-evident cap, unpierced stopper, and original protective packaging.
          </li>
          <li>
            Request a <strong>Return Merchandise Authorization (RMA)</strong> number, and ship only after we approve
            it. Parcels without one are not processed or credited.
          </li>
          <li>
            We quarantine and review accepted returns and deduct a 15% fee for restocking and handling. You pay
            insulated return postage.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Canceling Before We Pack</h2>
        <p>
          You may cancel, with a full refund (100%), at any time <strong>before insulated packing and
          courier pickup</strong>. After insulated packing or collection by the carrier, an order cannot be recalled and
          the return rules above apply. If time is short, put “URGENT CANCELLATION” in the subject line.
        </p>
      </div>

      <div>
        <h2>5. Exclusions From Refunds</h2>
        <p>No refund, credit, or replacement is given for:</p>
        <ul>
          <li>Vials missing flip caps, with a pierced stopper, or reconstituted in diluent or solvent.</li>
          <li>Vials that lose integrity through poor storage after delivery, such as any not kept at -20°C.</li>
          <li>Custom peptides, unless our ≥99% spec is missed in independent HPLC analysis.</li>
          <li>Late delivery from foreign customs checks, import holds, or wrong checkout addresses.</li>
          <li>The original shipping fee, except where our fulfillment error caused the problem.</li>
        </ul>
      </div>

      <div>
        <h2>6. When Refunds Appear</h2>
        <p>
          We send approved refunds to the original payment method promptly after inspection. Your bank or card network
          then sets the posting date, usually within <strong>5 to 10 business days</strong>.
        </p>
      </div>

      <div>
        <h2>7. Contact for Returns</h2>
        <p>
          For an RMA number, a transit damage claim, or a question about lot records, use the{" "}
          <a href="/contact-us">contact form</a> or email <strong>orders@truesciencelab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
