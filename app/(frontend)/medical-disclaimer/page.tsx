import { ShieldAlert } from "lucide-react";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Medical Disclaimer & Research Use | True Science Lab";
const DESCRIPTION =
  "Medical disclaimer from True Science Lab: all compounds are Research Use Only, for in-vitro laboratory work, and never for humans or animals.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/medical-disclaimer` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/medical-disclaimer`,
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

export default function MedicalDisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Required Notice"
      title="Medical Disclaimer"
      intro="This Research Use Only (RUO) disclosure is mandatory reading before you browse, order, or handle any laboratory compound supplied by True Science Lab."
      lastUpdated="December 23, 2026"
    >
      {/* Prominent RUO Compliance Alert Box (Midnight Navy matching homepage theme) */}
      <div className="trl-night-surface rounded-2xl p-5 sm:p-6 mb-10 not-prose text-white shadow-[0_18px_40px_-24px_rgba(10,25,48,0.45)]">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-trl-teal">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">
              Notice: For Research Use Only (RUO)
            </h3>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
              True Science Lab supplies all peptides, lyophilized reagents, and analytical reference materials
              solely for{" "}
              <strong className="text-white font-semibold">
                chromatographic calibration, receptor modeling, cellular assays, and in-vitro laboratory studies
              </strong>
              . No compound we supply is intended for veterinary, human, medical, or clinical administration.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2>1. Classified for Research Use Only (RUO)</h2>
        <p>
          “The Company” is True Science Lab. All materials it distributes are chemical research reagents solely
          for <strong>in-vitro laboratory experiments</strong>. They are{" "}
          <strong>
            not foods, cosmetics, dietary supplements, human drugs, or medications compounded
          </strong>{" "}
          under the Federal Food, Drug, and Cosmetic Act, Section 503A or 503B.
        </p>
        <p>
          No True Science Lab reagent may enter a human or animal body under any circumstances, whether by topical
          application, inhalation, ingestion, injection, or any other route.
        </p>
      </div>

      <div>
        <h2>2. No FDA Review or Therapeutic Claims</h2>
        <p>
          No material, molecular summary, or analytical note found here has been approved, cleared, or reviewed by
          the <strong>U.S. Food and Drug Administration (FDA)</strong>, or any medical regulator, including
          the European Medicines Agency (EMA).
        </p>
        <p>
          No True Science Lab product is intended to prevent, mitigate, cure, treat, or diagnose any health
          disorder, metabolic condition, or disease.
        </p>
      </div>

      <div>
        <h2>3. Certifications by Purchasers</h2>
        <p>
          Buyers must be 21+ and trained researchers, laboratory technicians, or institutional buyers.
          Each order you place affirms that:
        </p>
        <ul>
          <li>You are scientifically trained and institutionally authorized for safe work with biochemical reagents.</li>
          <li>
            Your laboratory maintains chemical waste protocols, eyewash stations, fume hoods, and suitable containment
            controls.
          </li>
          <li>
            At no time will you resell, market, or relabel our compounds for clinical, personal, or consumer use.
          </li>
          <li>Full legal responsibility for following all biosafety and chemical-handling laws rests with you.</li>
        </ul>
      </div>

      <div>
        <h2>4. Laboratory Handling &amp; Accepted Risk</h2>
        <p>
          Working with research peptides carries inherent risk. Only trained personnel may store, reconstitute, or
          test them, always wearing proper{" "}
          <strong>Personal Protective Equipment (PPE)</strong>, including safety eyewear, nitrile gloves, and
          lab coats.
        </p>
        <p>
          Secure storage, containment, bench preparation, and lawful disposal of any material bought from True
          Science Lab are the buyer&apos;s responsibility alone.
        </p>
      </div>

      <div>
        <h2>5. Nothing Here Is Medical Advice</h2>
        <p>
          No part of this website, its research articles, Certificate of Analysis (COA) files, or replies from support
          is clinical, medical, or dosing guidance. Sequence data, molecular weights, and pathway summaries are
          published solely for academic and analytical reference.
        </p>
      </div>

      <div>
        <h2>6. Safety Sheets &amp; Compliance Help</h2>
        <p>
          Biosafety officers and compliance teams can ask about HPLC/MS files for a lot or Safety Data Sheets (SDS)
          through our <a href="/contact-us">contact form</a> or email{" "}
          <strong>orders@truesciencelab.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
