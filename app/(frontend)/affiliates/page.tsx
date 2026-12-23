import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  AlertTriangle,
  ArrowRight,
  BadgePercent,
  BarChart3,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Link2,
  LineChart,
  LogIn,
  ShieldCheck,
  TrendingUp,
  XCircle,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { getAffiliateForUser } from "@/lib/affiliate/getAffiliateForUser";
import type { AffiliateSettings } from "@/lib/types/affiliate";
import ApplyForm from "@/components/affiliates/ApplyForm";
import AffiliateBenefitsSection from "@/components/affiliates/AffiliateBenefitsSection";
import AboutPageAnimator from "@/components/about/AboutPageAnimator";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { siteUrl } from "@/lib/siteUrl";

const PAGE_URL = `${siteUrl}/affiliates`;
const TITLE = "Peptide Affiliate Program Paying 10% | True Science Lab";
const DESCRIPTION =
  "Peptide affiliate program paying 10% commission when buyers enter your code at checkout. Free to join, $50 minimum payout, research use only.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Peptide Affiliate Program Paying 10%",
    description:
      "Share your code with laboratory readers and earn 10% commission on the discounted subtotal. Request a payout from $50. For laboratory research use only.",
    url: PAGE_URL,
    siteName: "True Science Lab",
    type: "website",
    images: [{ url: `${siteUrl}/assets/brand/tsl-affiliate-banner.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/brand/tsl-affiliate-banner.png`],
  },
};

export const dynamic = "force-dynamic";

async function getAffiliateSettings(): Promise<AffiliateSettings> {
  const fallback: AffiliateSettings = {
    defaultCommissionRate: 10,
    defaultCommissionType: "percentage",
    defaultCookieDurationDays: 30,
    defaultPendingPeriodDays: 14,
    defaultMinimumPayoutThreshold: 50,
    defaultCommissionOn: "subtotal_after_coupon",
  };
  try {
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({ slug: "affiliate-settings" });
    return (settings as unknown as AffiliateSettings) ?? fallback;
  } catch (err) {
    console.error("Failed to load affiliate settings:", err);
    return fallback;
  }
}

const processSteps = [
  {
    number: "01",
    title: "Submit Application",
    description:
      "Fill in the form below. Joining is free, audience size does not matter, and a person reads every application against our research-use-only content rules.",
  },
  {
    number: "02",
    title: "Receive Your Code",
    description:
      "Approved partners get a personal discount code and a dashboard. Commission is credited when buyers enter that code at checkout.",
  },
  {
    number: "03",
    title: "Share Research Content",
    description:
      "Describe compounds as laboratory materials, disclose the partnership under FTC rules, and give readers your checkout code.",
  },
  {
    number: "04",
    title: "Payouts On Request",
    description:
      "Each commission clears after a hold. With $50 approved, request a payout in your dashboard and our staff send it.",
  },
];

const purposeFeatures = [
  {
    icon: TrendingUp,
    title: "Commission On Each Credited Order",
    description: "Earn on the discounted subtotal whenever a buyer checks out with your code.",
  },
  {
    icon: BadgePercent,
    title: "Discount For Readers",
    description: "Buyers who enter your code at checkout pay a reduced subtotal.",
  },
  {
    icon: LineChart,
    title: "Partner Dashboard Figures",
    description: "Check conversions, order revenue, and pending, approved, and paid commission totals.",
  },
  {
    icon: DollarSign,
    title: "Payouts You Request",
    description: "Ask for your approved balance in the dashboard, and our staff pay it.",
  },
];

const prohibitedPractices = [
  "No research peptide may carry human-use, diagnostic, therapeutic, or medical claims",
  "Never imply weight-loss, cosmetic, or athletic performance-enhancing effects",
  "In paid search, no PPC bids on “True Science Lab” or our trademarked terms",
  "Never alter a Certificate of Analysis file, or the True Science Lab seal or logo",
  "No consumer ingestion advice, health claims, or therapeutic promises",
  "No misleading income claims and no multi-tier recruiting",
];

const contentStandards = [
  "Keep the tone analytical and scientific, within Research Use Only (RUO) standards",
  "Make your affiliate disclosure easy to see, following FTC endorsement rules",
  "Link only to our active catalog and current compound pages",
  "State in every piece: compounds are only for in-vitro laboratory investigation",
  "Use only marketing materials and test documents that our team has approved",
];

function buildJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Affiliate Program", item: PAGE_URL },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${PAGE_URL}#howto`,
        name: "Joining the True Science Lab affiliate program",
        description:
          "Four steps take you from an application to a payout request in the True Science Lab research peptide affiliate program.",
        step: processSteps.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: [
          ...faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        ],
      },
    ],
  };
}

export default async function AffiliatesPage() {
  const [user, settings] = await Promise.all([getPayloadUser(), getAffiliateSettings()]);
  const affiliate = user ? await getAffiliateForUser(user.id) : null;

  const isPercentage = settings.defaultCommissionType === "percentage";
  const commissionLabel = isPercentage
    ? `${settings.defaultCommissionRate}%`
    : `$${settings.defaultCommissionRate}`;

  const exampleOrder = 200;
  const exampleCommission = isPercentage
    ? (exampleOrder * settings.defaultCommissionRate) / 100
    : settings.defaultCommissionRate;

  const avgOrder = 150;
  const perReferralCommission = isPercentage
    ? (avgOrder * settings.defaultCommissionRate) / 100
    : settings.defaultCommissionRate;

  const faqs = [
    {
      question: "How do True Science Lab partners earn commission?",
      answer: `Apply, pass content review, and receive a code. When buyers enter it at checkout, inside or outside the listed ${settings.defaultCookieDurationDays}-day period, you earn ${commissionLabel} commission.`,
    },
    {
      question: "How are partner payouts made?",
      answer: `Request a payout in your dashboard once your approved balance reaches $${settings.defaultMinimumPayoutThreshold}, and our staff pay it using your submitted payout details.`,
    },
    {
      question: "How long does new commission stay pending?",
      answer: `Commission stays pending for ${settings.defaultPendingPeriodDays} days from confirmed payment, which allows for refunds and order changes. Approved amounts then join the balance you can request.`,
    },
    {
      question: "Can science educators and small blogs apply?",
      answer:
        "Yes. Academic publishers, biochemistry newsletters, science podcasts, and analytical research sites can apply. We check scientific accuracy and RUO compliance; audience size is not a criterion.",
    },
    {
      question: "How does the discount code give me commission credit?",
      answer:
        "Your code is saved with the order when a buyer enters it at checkout, and that creates the commission. A visit or a shared link alone earns nothing.",
    },
    {
      question: "Does the listed referral period matter?",
      answer: `No credit depends on the listed ${settings.defaultCookieDurationDays}-day period. A laboratory buyer who returns later still earns you commission by entering your code.`,
    },
    {
      question: "Do partners get their own discount code?",
      answer:
        "Yes. Each approved partner gets a personal code that lowers the researcher's subtotal at checkout and credits the order to you.",
    },
    {
      question: "Which partner is credited if several are involved?",
      answer:
        "The partner whose code is entered at checkout receives the commission. If the buyer enters no partner code, no partner is credited, even within the 30-day period.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-trl-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(faqs)) }}
      />

      <AboutPageAnimator>
        {/* ========================================================= */}
        {/* 1. HERO SECTION                                           */}
        {/* ========================================================= */}
        <section className="pt-24 sm:pt-28 pb-14 sm:pb-18 bg-white border-b border-trl-black/[0.08]">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6 text-center">
            <div className="flex justify-center mb-6">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Affiliate Program" },
                ]}
              />
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="about-fade font-ui inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-semibold uppercase tracking-[0.12em] mb-6">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>For Research Publishers and Educators</span>
              </div>

              <h1 className="about-fade font-display text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black mb-5">
                Research Peptide <span className="italic">Affiliate Program</span>
              </h1>

              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed mb-8 max-w-2xl mx-auto">
                Introduce laboratories to a US-based research peptide supplier. Earn{" "}
                <strong className="text-trl-black font-semibold">{commissionLabel} commission</strong> on each
                credited order of{" "}
                <Link href="/shop" className="text-trl-black font-semibold underline underline-offset-4 hover:text-trl-tealDark">
                  ≥99% HPLC-target research peptides
                </Link>
                . Your code, not the listed {settings.defaultCookieDurationDays}-day period, earns you
                the credit.
              </p>

              <div className="about-fade flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                <Link
                  href="#apply"
                  className="trl-pill inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-xs sm:text-sm font-semibold shadow-sm group"
                >
                  <span>Start an Application</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/shop"
                  className="trl-pill inline-flex items-center justify-center gap-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/60 text-trl-black px-6 py-3.5 text-xs sm:text-sm font-semibold"
                >
                  <FlaskConical className="w-4 h-4 text-trl-tealDark" />
                  <span>View the Catalog</span>
                </Link>
              </div>

              <div className="about-fade flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 font-ui text-[11px] font-semibold text-trl-black uppercase tracking-wider">
                {[
                  `${commissionLabel} Commission`,
                  `${settings.defaultCookieDurationDays}-Day Period`,
                  "Credit by Discount Code",
                  `$${settings.defaultMinimumPayoutThreshold} Min Payout`,
                  "On-Request Payouts",
                ].map((label) => (
                  <span key={label} className="px-2.5 py-1 rounded-full bg-slate-100 border border-trl-black/[0.06]">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. PROGRAM BANNER                                         */}
        {/* ========================================================= */}
        <section className="py-12 sm:py-16">
          <div className="about-fade max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="rounded-3xl sm:rounded-[36px] overflow-hidden border border-trl-black/[0.08] shadow-2xs">
              <img
                src="/assets/brand/tsl-affiliate-banner.png"
                alt="Three research vials and a laboratory beaker"
                className="w-full h-[240px] sm:h-[340px] md:h-[420px] object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. PROGRAM TERMS AT A GLANCE                               */}
        {/* ========================================================= */}
        <section className="py-12 sm:py-20 bg-[#F6F8FC] border-y border-trl-black/[0.05]">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Program Summary
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                Key Terms for Partners
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                One table of rates, limits, and rules for publishers, creators, and laboratories.
              </p>
            </div>

            <div className="about-fade trl-card overflow-x-auto rounded-2xl sm:rounded-[24px] border border-trl-black/[0.06]">
              <table className="w-full text-left text-sm">
                <tbody>
                  {[
                    ["Partner rate", `${commissionLabel} of the discounted subtotal per credited order`],
                    ["Upper limit", "None; total commission has no volume limit"],
                    ["Listed period", `${settings.defaultCookieDurationDays} calendar days; not used for credit`],
                    ["Credit basis", "Your discount code, entered at checkout"],
                    ["Code validity", "Open-ended; your discount code has no expiry date"],
                    ["Buyer discount", "Applied when buyers enter your code"],
                    ["Payout minimum", `$${settings.defaultMinimumPayoutThreshold} in approved commission`],
                    ["Payout timing", "After your request"],
                    ["Joining fee", "None; applying and membership are both free"],
                    ["Minimum audience", "None; content quality and RUO compliance decide the outcome"],
                    ["Our review", "A person checks every application against RUO content rules"],
                    ["Suitable channels", "Podcasts, academic sites, laboratory groups, newsletters, research blogs"],
                    ["Not allowed", "PPC brand bids, medical/diagnostic advice, human consumption claims"],
                  ].map(([term, detail], i) => (
                    <tr key={term} className={i % 2 === 1 ? "bg-slate-50/70" : undefined}>
                      <th
                        scope="row"
                        className="px-5 sm:px-6 py-3.5 font-semibold text-trl-black align-top whitespace-nowrap border-b border-trl-black/[0.06] text-xs sm:text-sm"
                      >
                        {term}
                      </th>
                      <td className="px-5 sm:px-6 py-3.5 text-trl-muted align-top border-b border-trl-black/[0.06] text-xs sm:text-sm">
                        {detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. WHO THIS PROGRAM IS BUILT FOR (Dark Night Surface)      */}
        {/* ========================================================= */}
        <section className="relative py-20 sm:py-24 overflow-hidden">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="trl-night-surface relative overflow-hidden rounded-3xl sm:rounded-[36px] p-6 sm:p-12 lg:p-14 text-white shadow-[0_24px_60px_-24px_rgba(10,25,48,0.45)] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <div className="order-2 lg:order-1">
                <div className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-trl-teal text-[11px] font-semibold uppercase tracking-[0.12em] mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Partner Fit</span>
                </div>
                <h2 className="about-fade font-display text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-[-0.03em] mb-5 leading-[1.08]">
                  A Program for Laboratory Science Writers
                </h2>
                <p className="about-fade text-[13.5px] sm:text-base text-white/70 leading-relaxed mb-4 max-w-xl">
                  It fits writers, educators, and institutions whose readers work with in-vitro biochemistry,
                  peptide synthesis methods, or receptor models in cultured cells.
                </p>
                <p className="about-fade text-[13.5px] sm:text-base text-white/70 leading-relaxed mb-8 max-w-xl">
                  The Research Use Only (RUO) rules are written out below. They cover claims to avoid, disclosures to
                  make, and the documents you may share.
                </p>

                <Link
                  href="#apply"
                  className="about-fade trl-pill inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy px-7 py-3.5 text-xs sm:text-sm font-semibold shadow-sm"
                >
                  <span>Go to Application</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="about-stagger grid grid-cols-1 sm:grid-cols-2 gap-4 order-1 lg:order-2">
                {purposeFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="about-stagger-item border border-white/10 bg-white/[0.06] backdrop-blur-xs rounded-2xl p-5 sm:p-6 hover:bg-white/[0.1] transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white text-trl-navy flex items-center justify-center mb-4 shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-normal text-base sm:text-lg text-white mb-1.5">{feature.title}</h3>
                      <p className="text-xs text-white/70 leading-relaxed">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. BENEFITS SECTION                                       */}
        {/* ========================================================= */}
        <AffiliateBenefitsSection
          cookieDurationDays={settings.defaultCookieDurationDays}
          minimumPayoutThreshold={settings.defaultMinimumPayoutThreshold}
        />

        {/* ========================================================= */}
        {/* 6. HOW IT WORKS (Four Sequential Steps)                   */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Joining Steps
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                Four Steps to Get Started
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                No installation is needed. We check every application against the laboratory content
                standards before issuing a code.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="about-stagger-item trl-card rounded-2xl sm:rounded-[22px] p-6 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="font-display text-3xl font-light text-trl-black/15 block mb-3">
                    {step.number}
                  </span>
                  <h3 className="font-semibold text-trl-black text-base mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-trl-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. COMMISSION SIMULATION & STRUCTURE CARD                 */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 bg-[#F6F8FC] border-y border-trl-black/[0.05]">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="about-fade trl-night-surface rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-12 md:p-16 text-white shadow-[0_24px_60px_-24px_rgba(10,25,48,0.45)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-trl-teal/10 blur-[130px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/4" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-px bg-trl-teal" />
                    <span className="font-ui text-xs uppercase tracking-[0.2em] text-trl-teal font-semibold">
                      Commission Math
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-5 leading-tight tracking-[-0.03em]">
                    How Commission Works
                  </h2>
                  <p className="text-[13.5px] sm:text-base text-white/70 mb-8 leading-relaxed max-w-lg">
                    You earn {commissionLabel} commission on the order subtotal after the buyer&apos;s
                    discount, with no cap and no tiers. The sums shown are arithmetic examples only.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5">
                      <span className="font-display block text-2xl sm:text-3xl font-light text-white mb-1">
                        {settings.defaultCookieDurationDays}-Day
                      </span>
                      <span className="font-ui text-[10px] font-semibold uppercase tracking-wider text-trl-teal mb-1 block">
                        Listed Period
                      </span>
                      <p className="text-[11px] text-white/60 leading-relaxed">
                        This does not affect credit. Your code still earns it after 30 days.
                      </p>
                    </div>

                    <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5">
                      <span className="font-display block text-2xl sm:text-3xl font-light text-white mb-1">
                        Code
                      </span>
                      <span className="font-ui text-[10px] font-semibold uppercase tracking-wider text-trl-teal mb-1 block">
                        Credit
                      </span>
                      <p className="text-[11px] text-white/60 leading-relaxed">
                        Orders are credited only when buyers enter your discount code.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Calculator Card */}
                <div className="bg-white/[0.07] backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-ui text-xs font-semibold uppercase tracking-widest text-white/60">
                      Worked Example
                    </span>
                    <span className="font-ui text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-trl-teal/15 text-trl-teal border border-trl-teal/30">
                      Our Rate
                    </span>
                  </div>

                  <div className="space-y-4 pb-6 border-b border-white/10">
                    <div className="flex justify-between items-baseline">
                      <span className="font-ui text-xs uppercase tracking-wider text-white/60">Net Order</span>
                      <span className="font-mono text-xl sm:text-2xl text-white font-bold">
                        ${exampleOrder.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <span className="font-ui text-xs uppercase tracking-wider text-trl-teal font-semibold">
                        You Earn ({commissionLabel})
                      </span>
                      <span className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-trl-teal">
                        ${exampleCommission.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <span className="font-ui text-xs font-semibold uppercase tracking-wider text-white/60 block mb-3">
                      Sample Monthly Commission (${avgOrder} net orders)
                    </span>
                    <div className="space-y-2.5">
                      {[10, 25, 50].map((referrals) => (
                        <div
                          key={referrals}
                          className="flex justify-between items-center px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10"
                        >
                          <span className="text-xs font-semibold text-white/80">{referrals} orders / month</span>
                          <span className="font-mono text-sm sm:text-base font-bold text-trl-teal">
                            ${(perReferralCommission * referrals).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-white/40 mt-3 leading-relaxed">
                      These figures are examples and do not guarantee any income. Your result depends on audience
                      size, engagement, and orders placed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. CONTENT STANDARDS & COMPLIANCE (Dual Panels)           */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Partner Rules
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                RUO Partner Content Rules
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                True Science Lab supplies its compounds only for in-vitro laboratory and biochemical research. Both lists
                below bind every partner and cover everything you publish.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Prohibited Panel */}
              <div className="about-stagger-item bg-rose-50/60 rounded-2xl sm:rounded-[24px] p-6 sm:p-9 border border-rose-200">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-rose-100 flex items-center justify-center shrink-0 border border-rose-200">
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-normal text-rose-950">Banned Promotion</h3>
                    <span className="font-ui text-[11px] font-semibold uppercase tracking-wider text-rose-600">No Exceptions</span>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {prohibitedPractices.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-rose-900/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Required Standards Panel */}
              <div className="about-stagger-item bg-emerald-50/50 rounded-2xl sm:rounded-[24px] p-6 sm:p-9 border border-emerald-200">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0 border border-emerald-200">
                    <ShieldCheck className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-normal text-emerald-950">Publishing Rules</h3>
                    <span className="font-ui text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Always Required</span>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {contentStandards.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-emerald-900/90 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. AFFILIATE TOOLKIT                                      */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 trl-wash-band border-t border-trl-black/[0.05]">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Partner Tools
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                What Approved Partners Get
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                After approval you receive a code, reporting, and clear content rules.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {[
                {
                  icon: BarChart3,
                  title: "Credited Order Totals",
                  desc: "Your dashboard lists credited orders, their subtotals, and commission by status.",
                },
                {
                  icon: Link2,
                  title: "Link to Share",
                  desc: "Copy your link to our website and remind readers to enter your code.",
                },
                {
                  icon: BadgePercent,
                  title: "Your Discount Code",
                  desc: "Buyers save when they type it at checkout, and that entry earns your commission.",
                },
                {
                  icon: FileText,
                  title: "Certificates to Cite",
                  desc: "Point readers to published certificates, searchable by compound or lot number.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="about-stagger-item trl-card rounded-2xl sm:rounded-[22px] p-6 sm:p-8 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-trl-tealSoft flex items-center justify-center mb-5 text-trl-tealDark">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-normal text-trl-black mb-1.5">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-trl-muted leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 10. APPLICATION SECTION (#apply)                          */}
        {/* ========================================================= */}
        <section id="apply" className="bg-white py-16 sm:py-24 px-4 sm:px-6 scroll-mt-28 border-t border-trl-black/[0.05]">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div>
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-trl-tealDark">
                Start Here
              </span>
              <h2 className="about-fade font-display text-3xl sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-4">
                Submit Your Application
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed mb-8">
                The form takes about 2–3 minutes. Apply if your readers care about HPLC purity (release target ≥99%)
                and you will follow the RUO content rules.
              </p>

              <div className="about-stagger grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="about-stagger-item bg-trl-navy rounded-2xl p-4 text-center">
                  <BadgePercent className="w-5 h-5 text-trl-teal mx-auto mb-1.5" />
                  <div className="font-display text-2xl font-normal text-white">{commissionLabel}</div>
                  <p className="font-ui text-[10px] font-semibold uppercase tracking-wider text-white/60 mt-0.5">Commission</p>
                </div>
                <div className="about-stagger-item bg-trl-navy rounded-2xl p-4 text-center">
                  <Clock className="w-5 h-5 text-trl-teal mx-auto mb-1.5" />
                  <div className="font-display text-2xl font-normal text-white">
                    {settings.defaultCookieDurationDays}d
                  </div>
                  <p className="font-ui text-[10px] font-semibold uppercase tracking-wider text-white/60 mt-0.5">Period</p>
                </div>
                <div className="about-stagger-item bg-trl-navy rounded-2xl p-4 text-center">
                  <DollarSign className="w-5 h-5 text-trl-teal mx-auto mb-1.5" />
                  <div className="font-display text-2xl font-normal text-white">
                    ${settings.defaultMinimumPayoutThreshold}
                  </div>
                  <p className="font-ui text-[10px] font-semibold uppercase tracking-wider text-white/60 mt-0.5">Minimum</p>
                </div>
              </div>
            </div>

            {/* Application Shell */}
            <div className="about-fade trl-card rounded-2xl sm:rounded-[24px] p-6 sm:p-8 md:p-10">
              {!user && (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-trl-tealSoft flex items-center justify-center text-trl-tealDark mx-auto mb-4">
                    <LogIn className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl text-trl-black font-normal mb-2">
                    Log In or Register
                  </h3>
                  <p className="text-sm text-trl-muted mb-6 max-w-sm mx-auto leading-relaxed">
                    Each application is saved to an account. Log in or create a free one, then come back here.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      href="/register?callbackUrl=/affiliates"
                      className="trl-pill px-6 py-3 rounded-full text-xs font-semibold text-white bg-trl-black hover:bg-trl-navy transition-all shadow-xs"
                    >
                      Create an Account
                    </Link>
                    <Link
                      href="/login?callbackUrl=/affiliates"
                      className="trl-pill px-6 py-3 rounded-full text-xs font-semibold text-trl-black bg-white border border-trl-black/12 hover:bg-trl-tealSoft/60 transition-colors"
                    >
                      Log In
                    </Link>
                  </div>
                </div>
              )}

              {user && affiliate && (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-trl-tealSoft flex items-center justify-center text-trl-tealDark mx-auto mb-4">
                    <LineChart className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl text-trl-black font-normal mb-2">
                    {affiliate.status === "approved" ? "You Are Approved" : "Application Status"}
                  </h3>
                  <p className="text-sm text-trl-muted mb-6 max-w-sm mx-auto leading-relaxed">
                    {affiliate.status === "approved" &&
                      "Open your dashboard to see conversions, copy your code, and request a payout."}
                    {affiliate.status === "pending" &&
                      "Our team is reviewing your application. You do not need to reapply."}
                    {affiliate.status === "suspended" &&
                      "Partner access is suspended. Email our support team for details."}
                    {affiliate.status === "rejected" &&
                      "We did not approve this application because of our content compliance rules."}
                  </p>
                  {affiliate.status === "approved" && (
                    <Link
                      href="/affiliates/dashboard"
                      className="trl-pill inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold text-white bg-trl-black hover:bg-trl-navy transition-all shadow-xs"
                    >
                      <span>View Your Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}

              {user && !affiliate && (
                <>
                  <div className="mb-6 pb-4 border-b border-trl-black/[0.07]">
                    <h3 className="font-display text-2xl text-trl-black font-normal">
                      Application Form
                    </h3>
                    <p className="text-xs text-trl-muted mt-1">
                      Applicant <strong className="text-trl-black">{user.email}</strong>
                    </p>
                  </div>
                  <ApplyForm />
                </>
              )}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 11. FAQ SECTION                                           */}
        {/* ========================================================= */}
        <FAQSection
          badgeText="Partner Program FAQ"
          title={
            <>
              Program Terms <span className="text-trl-tealDark italic font-normal">Explained</span>
            </>
          }
          subtitle="How credit, holds, payout requests, codes, and eligibility work."
          faqs={faqs}
        />

        {/* ========================================================= */}
        {/* 12. COMPLIANCE & LEGAL NOTICE                             */}
        {/* ========================================================= */}
        <section className="bg-[#F6F8FC] text-trl-muted py-10 sm:py-12 px-4 sm:px-6 border-t border-trl-black/[0.05]">
          <div className="max-w-4xl mx-auto text-center">
            <p className="about-fade text-xs leading-relaxed">
              <strong className="text-trl-black font-semibold">Research Use Only (RUO):</strong> True Science Lab supplies
              its research compounds strictly for in-vitro laboratory work, cell-based assays, and analytical calibration.
              No product is a drug, medical treatment, dietary supplement, or food additive, and none may ever be given to a
              person or an animal by any route. Every partner must meet FTC disclosure rules in full and cite scientific
              sources accurately.
            </p>
          </div>
        </section>
      </AboutPageAnimator>

      <Footer />
    </main>
  );
}
