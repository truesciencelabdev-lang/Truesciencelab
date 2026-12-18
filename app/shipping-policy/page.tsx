import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Shipping & Handling Policy | True Science Lab";
const DESCRIPTION =
  "True Science Lab US fulfillment timelines, temperature-buffered packaging, courier tracking, and discreet laboratory delivery standards.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/shipping-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/shipping-policy`,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/assets/brand/trl-retatrutide-vial.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/trl-retatrutide-vial.png`],
  },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Cold-Chain Logistics"
      title="Shipping & Handling Policy"
      intro="Every True Science Lab parcel is packed under strict laboratory handling protocols to preserve lyophilized stability, vacuum seals, and sequence integrity from our US storage facility to your lab."
      lastUpdated="November 14, 2026"
    >
      <div>
        <h2>1. Processing &amp; Dispatch Schedule</h2>
        <p>
          In-stock catalog peptides are held in climate-controlled US storage. Once payment clears and address checks
          finish, orders are packed and handed to our courier partners within <strong>1 to 3 business days</strong>{" "}
          (Monday–Friday, excluding US federal holidays).
        </p>
        <p>
          Custom synthesis batches and bulk institutional allocations follow dedicated production timelines confirmed
          with your quote.
        </p>
      </div>

      <div>
        <h2>2. Insulated Protective Packaging</h2>
        <p>
          Although lyophilized solids remain stable across brief transit windows, True Science Lab shields every parcel
          from thermal swings and UV exposure:
        </p>
        <ul>
          <li>Type-1 borosilicate glass vials closed with PTFE-lined butyl stoppers and tamper-evident crimp caps.</li>
          <li>Thermal-insulated liners or rigid protective foam inserts.</li>
          <li>Cooling gel packs to buffer ambient temperature spikes in transit.</li>
          <li>
            <strong>Immediate Cold Storage:</strong> Upon delivery, transfer vials promptly into a laboratory freezer
            at <strong>-20&deg;C</strong> (or <strong>-80&deg;C</strong> for long-term archiving). Do not leave
            parcels in sunlight or warm receiving docks.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Courier Services &amp; Transit Estimates</h2>
        <p>We ship exclusively via tracked national carriers (such as FedEx and UPS) to minimize time in transit:</p>
        <ul>
          <li>
            <strong>Standard Tracked Ground / Air:</strong> Generally 2 to 4 business days across the contiguous US.
          </li>
          <li>
            <strong>Priority Express:</strong> 1 to 2 business days expedited service for time-sensitive assays.
          </li>
          <li>
            <strong>Checkout Rate Calculation:</strong> Live shipping tiers, fees, and estimated arrival dates appear at
            checkout based on your destination.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Domestic &amp; International Coverage</h2>
        <p>
          True Science Lab ships across all 50 US states and to select international research destinations where
          permitted by export regulations:
        </p>
        <ul>
          <li>
            <strong>US Domestic Orders:</strong> Dispatched directly from our US facility with no customs clearance
            delays. We cannot ship to P.O. Boxes or unstaffed drop lockers where thermal custody cannot be ensured.
          </li>
          <li>
            <strong>International Orders:</strong> Purchasers are solely responsible for verifying local import rules
            and settling any customs duties, VAT, tariffs, or brokerage fees.
          </li>
          <li>
            True Science Lab assumes no liability for shipments held, delayed, or seized by foreign customs
            authorities.
          </li>
        </ul>
      </div>

      <div>
        <h2>5. Live Tracking &amp; Order Records</h2>
        <p>
          As soon as the carrier scans your parcel, an automated email with your tracking link is dispatched. You can
          also review fulfillment status, manifests, and lot references inside your{" "}
          <a href="/account">Account Portal</a>.
        </p>
      </div>

      <div>
        <h2>6. Delayed or Lost Parcels</h2>
        <p>Should a shipment stall unexpectedly in transit, our logistics team will intervene quickly:</p>
        <ul>
          <li>
            If tracking shows no movement for 5 consecutive business days, contact us via our{" "}
            <a href="/contact-us">Contact page</a> to initiate a formal carrier trace.
          </li>
          <li>
            If a parcel is verified lost or arrives structurally compromised, True Science Lab will dispatch a
            replacement shipment at zero additional cost.
          </li>
        </ul>
      </div>

      <div>
        <h2>7. Discreet Exterior Labeling</h2>
        <p>
          To safeguard institutional privacy and protect sensitive reagents during delivery, all orders ship in plain,
          reinforced outer cartons bearing no compound names or chemical descriptions on the outside.
        </p>
      </div>
    </LegalPageLayout>
  );
}
