import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Shipping & Cold-Chain Logistics Policy | TRL Research";
const DESCRIPTION =
  "TRL Research US dispatch schedules, temperature-buffered cold-chain packaging, discreet mailers, and delivery tracking guidelines.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/shipping-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/shipping-policy`,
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

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Cold-Chain Logistics"
      title="Shipping & Handling Policy"
      intro="Every TRL Research order is assembled under controlled laboratory packaging standards to protect peptide sequence integrity, lyophilized stability, and vacuum-seal quality from our US facility to your bench."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Fulfillment &amp; Dispatch Cadence</h2>
        <p>
          In-stock catalog compounds are stored in climate-controlled cryogenic vaults in the United States. Once payment
          clears and destination verification is complete, orders are packed and tendered to our courier partners within{" "}
          <strong>1 to 3 business days</strong> (Monday through Friday, excluding US federal holidays).
        </p>
        <p>
          Custom synthesis requests and large institutional reservations follow dedicated production lead times provided during
          quote confirmation.
        </p>
      </div>

      <div>
        <h2>2. Temperature-Buffered Packaging</h2>
        <p>
          While vacuum-lyophilized peptides remain stable in solid form during short transit windows, TRL Research protects every
          shipment against heat exposure and UV light:
        </p>
        <ul>
          <li>Type-1 borosilicate vials sealed with PTFE-lined butyl stoppers and tamper-evident aluminum crimp caps.</li>
          <li>Insulated thermal liners or expanded polystyrene protective enclosures.</li>
          <li>Refrigerated gel coolants to moderate ambient temperature spikes during transit.</li>
          <li>
            <strong>Upon-Arrival Storage:</strong> Transfer vials immediately upon receipt into a laboratory freezer at{" "}
            <strong>-20&deg;C</strong> (or <strong>-80&deg;C</strong> for extended archival storage). Do not leave parcels
            exposed to direct sunlight or warm loading docks.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Carrier Options &amp; Transit Windows</h2>
        <p>We ship exclusively via tracked national couriers (such as FedEx and UPS) to shorten transit duration:</p>
        <ul>
          <li><strong>Standard Tracked Ground / Air:</strong> Typically 2 to 4 business days across the continental US.</li>
          <li><strong>Priority Express:</strong> 1 to 2 business days expedited transit for time-critical assays.</li>
          <li>
            <strong>Dynamic Checkout Rates:</strong> Exact shipping options, carrier fees, and arrival estimates are calculated
            at checkout based on your delivery destination.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Domestic &amp; International Destinations</h2>
        <p>
          TRL Research delivers across all 50 US states and to eligible international research jurisdictions where permitted by
          export rules:
        </p>
        <ul>
          <li>
            <strong>Domestic US Orders:</strong> Shipped directly from our US facility without customs delays. We do not deliver
            to P.O. Boxes or unattended drop lockers where cold-chain custody cannot be maintained.
          </li>
          <li>
            <strong>International Orders:</strong> Recipients are solely responsible for confirming local import permissibility
            and paying any applicable customs duties, VAT, tariffs, or clearance fees.
          </li>
          <li>
            TRL Research cannot assume liability for parcels held, delayed, or confiscated by foreign customs agencies.
          </li>
        </ul>
      </div>

      <div>
        <h2>5. Tracking &amp; Batch Documentation</h2>
        <p>
          As soon as your parcel is scanned by the carrier, an automated confirmation email with your live tracking link is sent
          to your inbox. You can also inspect order status, manifests, and lot details inside your{" "}
          <a href="/account">Account Portal</a>.
        </p>
      </div>

      <div>
        <h2>6. Lost or Stalled Shipments</h2>
        <p>If a parcel encounters an unexpected transit exception, our logistics team will step in promptly:</p>
        <ul>
          <li>
            If tracking shows zero movement for 5 consecutive business days, reach out via our{" "}
            <a href="/contact-us">Contact page</a> so we can open a formal carrier investigation.
          </li>
          <li>
            If a shipment is confirmed lost in transit or arrives structurally damaged, TRL Research will dispatch a replacement
            order at no additional charge.
          </li>
        </ul>
      </div>

      <div>
        <h2>7. Plain Exterior Packaging</h2>
        <p>
          To protect institutional privacy and safeguard valuable reagents in transit, all parcels ship in unmarked, reinforced
          outer cartons with no compound names or chemical descriptions printed on the exterior label.
        </p>
      </div>
    </LegalPageLayout>
  );
}
