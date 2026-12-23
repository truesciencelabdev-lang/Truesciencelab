import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Shipping & Delivery Policy | True Science Lab";
const DESCRIPTION =
  "True Science Lab shipping policy: US dispatch times, insulated packaging, tracked delivery, and plain cartons.";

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
    images: [{ url: `${siteUrl}/assets/brand/tsl-retatrutide-vial.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/tsl-retatrutide-vial.png`],
  },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Insulated Shipping"
      title="Shipping &amp; Delivery Policy"
      intro="Insulated packing and sealed vials protect lyophilized compounds between our US facility and your laboratory. This page covers dispatch, carriers, tracking, and lost parcels."
      lastUpdated="December 23, 2026"
    >
      <div>
        <h2>1. Order Dispatch Times</h2>
        <p>
          Climate-controlled US storage holds our in-stock peptides. After payment clears and the address is checked,
          we pack your order and pass it to a courier within <strong>1 to 3 business days</strong>{" "}
          (Monday–Friday, excluding US federal holidays).
        </p>
        <p>
          Custom synthesis and bulk institutional orders run on separate production schedules, confirmed in your
          quote.
        </p>
      </div>

      <div>
        <h2>2. Packing and Insulation</h2>
        <p>
          Lyophilized solids tolerate short transit periods. True Science Lab still packs each parcel to limit
          temperature swings and UV exposure:
        </p>
        <ul>
          <li>Sealed glass vials, each closed with a stopper and a tamper-evident crimp cap.</li>
          <li>Insulating carton liners or stiff foam inserts.</li>
          <li>Cooling gel packs that slow warming on hot transit days.</li>
          <li>
            <strong>Freeze on Arrival:</strong> Move the vials without delay to a laboratory freezer at <strong>-20&deg;C</strong> (or <strong>-80&deg;C</strong> for long-term archives). Keep parcels
            away from sunlight and warm receiving docks.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Carriers &amp; Estimated Delivery Times</h2>
        <p>FedEx, UPS, and similar tracked national carriers deliver every order to keep transit times short:</p>
        <ul>
          <li>
            <strong>Tracked Standard Delivery:</strong> Contiguous US orders usually take 2 to 4 business days.
          </li>
          <li>
            <strong>Express Delivery:</strong> For time-sensitive assays, delivery in 1 to 2 business days.
          </li>
          <li>
            <strong>Rates at Checkout:</strong> Your destination sets the shipping options, fees, and estimated
            delivery times you see at checkout.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. US &amp; International Destinations</h2>
        <p>
          All 50 US states are served, as are selected research destinations abroad where export regulations
          allow us to ship:
        </p>
        <ul>
          <li>
            <strong>Within the US:</strong> Orders ship straight from our US facility and pass no customs.
            Unstaffed drop lockers and P.O. Boxes are not accepted, because parcels left there may overheat.
          </li>
          <li>
            <strong>Other Countries:</strong> Checking import rules is the buyer&apos;s sole responsibility, as
            is paying any customs duty, VAT, tariff, or brokerage fee.
          </li>
          <li>
            If foreign customs authorities hold, delay, or seize a shipment, True Science Lab is not
            liable.
          </li>
        </ul>
      </div>

      <div>
        <h2>5. Tracking &amp; Order Status</h2>
        <p>
          We email your tracking link once the order ships. The same link is listed with the status, items, and
          delivery address when you open the order in your{" "}
          <a href="/account">account page</a>.
        </p>
      </div>

      <div>
        <h2>6. Late or Missing Parcels</h2>
        <p>If a parcel stops moving or disappears, our logistics team acts quickly:</p>
        <ul>
          <li>
            After 5 consecutive business days without tracking movement, reach us through our{" "}
            <a href="/contact-us">contact form</a> and we open a carrier trace.
          </li>
          <li>
            A parcel verified as lost is replaced free. One that arrives damaged gets a free
            replacement or a full refund.
          </li>
        </ul>
      </div>

      <div>
        <h2>7. Plain Outer Cartons</h2>
        <p>
          Every order ships in a plain, reinforced outer carton that protects the reagents in transit. No compound
          name or chemical description is printed on the outside.
        </p>
      </div>
    </LegalPageLayout>
  );
}
