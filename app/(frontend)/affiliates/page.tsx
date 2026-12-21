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
const TITLE = "Peptide Affiliate Program | 10% Commission | True Science Lab";
const DESCRIPTION =
  "Earn 10% commission promoting research-grade peptides. 30-day cookie, dual link and code tracking, $50 minimum payout, paid monthly. Apply free in minutes.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Peptide Affiliate Program | 10% Commission",
    description:
      "Earn 10% commission with a 30-day cookie, dual link and code attribution, a $50 minimum payout and monthly payments. Research use only positioning throughout.",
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
    title: "Apply For Approval",
    description:
      "Submit the verified application form. There is no fee and no minimum follower requirement. We review each application against our Research Use Only content standards.",
  },
  {
    number: "02",
    title: "Receive Link & Code",
    description:
      "Upon approval, your partner portal issues an authenticated referral link and custom discount code. Both track independently and activate immediately.",
  },
  {
    number: "03",
    title: "Publish Compliant Content",
    description:
      "Share with your scientific readers, laboratory subscribers, or academic network. Official product photography and purity data sheets are provided.",
  },
  {
    number: "04",
    title: "Automated Monthly Payouts",
    description:
      "Commissions accrue in real time as orders settle. Once your balance clears the $50 threshold, payments disburse automatically each month.",
  },
];

const purposeFeatures = [
  {
    icon: TrendingUp,
    title: "Commission On Every Qualified Sale",
    description: "Earn predictable revenue on every verified peptide order, backed by solid-phase synthesis quality.",
  },
  {
    icon: BadgePercent,
    title: "Audience Discount Incentive",
    description: "Referred laboratory customers receive checkout savings, making your referral naturally compelling.",
  },
  {
    icon: LineChart,
    title: "Real-Time Analytical Tracking",
    description: "Observe real-time impressions, conversions, and settled commissions directly within your dashboard.",
  },
  {
    icon: DollarSign,
    title: "Reliable Monthly Disbursements",
    description: "Cleared balances are paid on an orderly monthly schedule with full reporting transparency.",
  },
];

const prohibitedPractices = [
  "No medical, therapeutic, diagnostic, or human-use claims regarding any research peptide",
  "No athletic performance enhancement, cosmetic, or weight-loss outcome framing",
  "No PPC bidding on “True Science Lab” or trademarked brand terms in paid search",
  "No unauthorized alteration of the True Science Lab seal, logos, or Certificate of Analysis files",
  "No therapeutic promises, health claims, or consumer ingestion recommendations",
  "No deceptive income representations or multi-tier recruitment tactics",
];

const contentStandards = [
  "Maintain an analytical, scientific tone strictly aligned with Research Use Only (RUO) standards",
  "Prominently disclose the affiliate relationship in accordance with FTC endorsement rules",
  "Direct traffic exclusively to active catalog items and lot-verified compound URLs",
  "Consistently reiterate that compounds are intended solely for in-vitro laboratory investigation",
  "Utilize only verified marketing materials and analytical documentation provided in your portal",
];

function buildJsonLd(
  settings: AffiliateSettings,
  commissionLabel: string,
  faqs: { question: string; answer: string }[]
) {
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
        name: "How to join the True Science Lab affiliate program",
        description:
          "The four steps to join the True Science Lab research peptide affiliate program, from application through to monthly commission payout.",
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
          {
            "@type": "Question",
            name: "What commission rate does the True Science Lab affiliate program pay?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `${commissionLabel} of order value on every qualifying sale, with no cap and no tiering. We track referrals through both your referral link, which carries a ${settings.defaultCookieDurationDays}-day cookie, and your personal discount code, which has no expiry.`,
            },
          },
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
      question: "How does the True Science Lab partner program work?",
      answer: `You apply, undergo content review, and receive your verified tracking link and custom coupon code. When researchers order within your ${settings.defaultCookieDurationDays}-day cookie window, you earn ${commissionLabel} commission.`,
    },
    {
      question: "How are commission disbursements processed?",
      answer: `Approved earnings are disbursed on a monthly cadence once your cleared balance reaches $${settings.defaultMinimumPayoutThreshold}, paid directly through your preferred payment option in the dashboard.`,
    },
    {
      question: "How long is the conversion holding window?",
      answer: `Referrals remain pending for ${settings.defaultPendingPeriodDays} days after delivery to accommodate returns or order adjustments, after which they are verified and included in the next monthly distribution.`,
    },
    {
      question: "Are scientific educators and boutique blogs eligible?",
      answer:
        "Yes. We welcome academic publishers, biochemistry newsletter writers, scientific podcasters, and analytical research portals. We review for scientific integrity and RUO compliance rather than raw follower count.",
    },
    {
      question: "How does dual attribution link and coupon tracking function?",
      answer:
        "Our attribution system monitors clicks via cookie and tracks custom coupon codes independently, ensuring you receive full credit whether a customer clicks your link or enters your code at checkout.",
    },
    {
      question: "What is the cookie attribution duration?",
      answer: `Your referral tracking link features a ${settings.defaultCookieDurationDays}-day persistent cookie window, ensuring that returning laboratory buyers within that month-long timeframe credit your account.`,
    },
    {
      question: "Can affiliates offer exclusive audience discount codes?",
      answer:
        "Yes. Every accepted partner is issued a personalized promotional discount code that gives referred researchers a discount while securing your attribution.",
    },
    {
      question: "How is attribution resolved when multiple channels interact?",
      answer:
        "Attribution defaults to the direct coupon code entered at purchase. If no code is entered, the active referral link cookie within the 30-day window receives the commission.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-trl-black font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(settings, commissionLabel, faqs)) }}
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
                <span>True Science Lab Research Partner Network</span>
              </div>

              <h1 className="about-fade font-display text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.03em] leading-[1.06] text-trl-black mb-5">
                Peptide Research <span className="italic">Affiliate Program</span>
              </h1>

              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed mb-8 max-w-2xl mx-auto">
                Partner with a verified United States peptide synthesis supplier. Earn{" "}
                <strong className="text-trl-black font-semibold">{commissionLabel} commission</strong> on every
                qualifying referral of{" "}
                <Link href="/shop" className="text-trl-black font-semibold underline underline-offset-4 hover:text-trl-tealDark">
                  ≥99% HPLC verified research peptides
                </Link>
                . Dual attribution tracks both your {settings.defaultCookieDurationDays}-day link and indefinite
                discount code.
              </p>

              <div className="about-fade flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                <Link
                  href="#apply"
                  className="trl-pill inline-flex items-center justify-center gap-2 rounded-full bg-trl-black hover:bg-trl-navy text-white px-7 py-3.5 text-xs sm:text-sm font-semibold shadow-sm group"
                >
                  <span>Apply to the Program</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/shop"
                  className="trl-pill inline-flex items-center justify-center gap-2 rounded-full border border-trl-black/12 bg-white hover:bg-trl-tealSoft/60 text-trl-black px-6 py-3.5 text-xs sm:text-sm font-semibold"
                >
                  <FlaskConical className="w-4 h-4 text-trl-tealDark" />
                  <span>Explore Research Catalog</span>
                </Link>
              </div>

              <div className="about-fade flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 font-ui text-[11px] font-semibold text-trl-black uppercase tracking-wider">
                {[
                  `${commissionLabel} Commission`,
                  `${settings.defaultCookieDurationDays}-Day Cookie`,
                  "Dual Link + Code Tracking",
                  `$${settings.defaultMinimumPayoutThreshold} Low Payout`,
                  "Monthly Disbursements",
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
                alt="True Science Lab peptide research affiliate program"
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
                Operational Overview
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                Program Terms at a Glance
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                Clear and transparent guidelines for academic publishers, scientific creators, and laboratory affiliates.
              </p>
            </div>

            <div className="about-fade trl-card overflow-x-auto rounded-2xl sm:rounded-[24px] border border-trl-black/[0.06]">
              <table className="w-full text-left text-sm">
                <tbody>
                  {[
                    ["Commission rate", `${commissionLabel} of order subtotal on every qualifying referral`],
                    ["Earnings cap", "None — unlimited scaling on high-volume laboratory orders"],
                    ["Cookie duration", `${settings.defaultCookieDurationDays} calendar days from initial referral click`],
                    ["Attribution model", "Independent referral link and coupon code tracking"],
                    ["Code expiration", "None — your custom discount code remains active indefinitely"],
                    ["Audience discount", "Referred buyers receive checkout savings automatically"],
                    ["Minimum payout threshold", `$${settings.defaultMinimumPayoutThreshold} minimum balance for release`],
                    ["Payout schedule", "Monthly automatic disbursements"],
                    ["Cost to join", "100% Free — no membership or software charges"],
                    ["Audience size requirement", "None — applications are evaluated on content compliance and fit"],
                    ["Review process", "Manual review by scientific partnership team against RUO criteria"],
                    ["Approved channels", "Research blogs, newsletters, academic portals, podcasts, laboratory communities"],
                    ["Prohibited promotion", "Human consumption claims, medical/diagnostic advice, branded PPC bidding"],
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
                  <span>Audience Alignment</span>
                </div>
                <h2 className="about-fade font-display text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-[-0.03em] mb-5 leading-[1.08]">
                  Engineered for Scientific Publishers &amp; Research Creators
                </h2>
                <p className="about-fade text-[13.5px] sm:text-base text-white/70 leading-relaxed mb-4 max-w-xl">
                  This program is built specifically for creators and institutions who communicate with audiences
                  engaged in in-vitro biochemistry, solid-phase synthesis, and cellular receptor models.
                </p>
                <p className="about-fade text-[13.5px] sm:text-base text-white/70 leading-relaxed mb-8 max-w-xl">
                  We provide a comprehensive framework ensuring all promotional content adheres to Research Use Only
                  (RUO) boundaries: documented compliance rules, approved COA documentation, and reliable attribution.
                </p>

                <Link
                  href="#apply"
                  className="about-fade trl-pill inline-flex items-center gap-2 rounded-full bg-white hover:bg-trl-tealSoft text-trl-navy px-7 py-3.5 text-xs sm:text-sm font-semibold shadow-sm"
                >
                  <span>Submit Partner Inquiry</span>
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
                Simple Onboarding
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                How to Join in Four Steps
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                No complex integration required. Every application is reviewed against our laboratory content
                standards to protect partner compliance.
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
                      Earning Potential
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white mb-5 leading-tight tracking-[-0.03em]">
                    Transparent Earning Structure
                  </h2>
                  <p className="text-[13.5px] sm:text-base text-white/70 mb-8 leading-relaxed max-w-lg">
                    Partners earn {commissionLabel} commission on qualifying order values with zero caps and no
                    arbitrary tiers. Below is an arithmetic illustration to help model your projections.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5">
                      <span className="font-display block text-2xl sm:text-3xl font-light text-white mb-1">
                        {settings.defaultCookieDurationDays}-Day
                      </span>
                      <span className="font-ui text-[10px] font-semibold uppercase tracking-wider text-trl-teal mb-1 block">
                        Cookie Window
                      </span>
                      <p className="text-[11px] text-white/60 leading-relaxed">
                        Purchases made within 30 days of the referral click credit to your account.
                      </p>
                    </div>

                    <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-5">
                      <span className="font-display block text-2xl sm:text-3xl font-light text-white mb-1">
                        Dual
                      </span>
                      <span className="font-ui text-[10px] font-semibold uppercase tracking-wider text-trl-teal mb-1 block">
                        Attribution
                      </span>
                      <p className="text-[11px] text-white/60 leading-relaxed">
                        Referral link + custom discount code operate independently for 100% capture.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Calculator Card */}
                <div className="bg-white/[0.07] backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-8 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-ui text-xs font-semibold uppercase tracking-widest text-white/60">
                      Sample Calculation
                    </span>
                    <span className="font-ui text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-trl-teal/15 text-trl-teal border border-trl-teal/30">
                      Live Rate
                    </span>
                  </div>

                  <div className="space-y-4 pb-6 border-b border-white/10">
                    <div className="flex justify-between items-baseline">
                      <span className="font-ui text-xs uppercase tracking-wider text-white/60">Order Value</span>
                      <span className="font-mono text-xl sm:text-2xl text-white font-bold">
                        ${exampleOrder.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between items-baseline">
                      <span className="font-ui text-xs uppercase tracking-wider text-trl-teal font-semibold">
                        Your Commission ({commissionLabel})
                      </span>
                      <span className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-trl-teal">
                        ${exampleCommission.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <span className="font-ui text-xs font-semibold uppercase tracking-wider text-white/60 block mb-3">
                      Estimated Monthly Volume (@ ${avgOrder} average order)
                    </span>
                    <div className="space-y-2.5">
                      {[10, 25, 50].map((referrals) => (
                        <div
                          key={referrals}
                          className="flex justify-between items-center px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10"
                        >
                          <span className="text-xs font-semibold text-white/80">{referrals} referrals / mo</span>
                          <span className="font-mono text-sm sm:text-base font-bold text-trl-teal">
                            ${(perReferralCommission * referrals).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-white/40 mt-3 leading-relaxed">
                      Projections are illustrative and do not guarantee specific income. Actual returns depend on your
                      audience size, engagement, and order volumes.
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
                Compliance Protocol
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                Content Standards &amp; RUO Governance
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                All compounds synthesized by True Science Lab are sold exclusively for laboratory in-vitro and biochemical
                investigation. Affiliate content must strictly adhere to these compliance parameters.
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
                    <h3 className="font-display text-xl font-normal text-rose-950">Prohibited Practices</h3>
                    <span className="font-ui text-[11px] font-semibold uppercase tracking-wider text-rose-600">Strictly Enforced</span>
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
                    <h3 className="font-display text-xl font-normal text-emerald-950">Content Standards</h3>
                    <span className="font-ui text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Required Practices</span>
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
                Partner Assets
              </span>
              <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-3">
                Your Complete Partner Toolkit
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed">
                Everything required to present verified peptide synthesis with complete analytical authority.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {[
                {
                  icon: BarChart3,
                  title: "Live Analytical Reporting",
                  desc: "Monitor visitor sessions, verified conversions, and monthly statements as they register.",
                },
                {
                  icon: Link2,
                  title: "Deep Link Generator",
                  desc: "Construct custom tracking URLs directly to specific peptide vials, lots, and category indices.",
                },
                {
                  icon: BadgePercent,
                  title: "Personalized Discount Code",
                  desc: "Issue direct checkout savings to your readers that credit commissions even without click tracking.",
                },
                {
                  icon: FileText,
                  title: "Verified Documentation & Creatives",
                  desc: "Access approved lot photographs, high-resolution vial assets, and verified HPLC/MS diagrams.",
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
                Join the Network
              </span>
              <h2 className="about-fade font-display text-3xl sm:text-4xl font-normal text-trl-black tracking-[-0.03em] mt-2 mb-4">
                Apply to the Partner Program
              </h2>
              <p className="about-fade text-[13.5px] sm:text-base text-trl-muted leading-relaxed mb-8">
                Applications take approximately 2–3 minutes. If your readership values analytical purity (≥99% HPLC)
                and you can represent compounds within rigorous RUO standards, we invite you to apply.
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
                  <p className="font-ui text-[10px] font-semibold uppercase tracking-wider text-white/60 mt-0.5">Cookie</p>
                </div>
                <div className="about-stagger-item bg-trl-navy rounded-2xl p-4 text-center">
                  <DollarSign className="w-5 h-5 text-trl-teal mx-auto mb-1.5" />
                  <div className="font-display text-2xl font-normal text-white">
                    ${settings.defaultMinimumPayoutThreshold}
                  </div>
                  <p className="font-ui text-[10px] font-semibold uppercase tracking-wider text-white/60 mt-0.5">Min Payout</p>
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
                    Create Account to Apply
                  </h3>
                  <p className="text-sm text-trl-muted mb-6 max-w-sm mx-auto leading-relaxed">
                    To link your application to an authenticated partner dashboard, please sign in or register a free
                    research account.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      href="/register?callbackUrl=/affiliates"
                      className="trl-pill px-6 py-3 rounded-full text-xs font-semibold text-white bg-trl-black hover:bg-trl-navy transition-all shadow-xs"
                    >
                      Create Partner Account
                    </Link>
                    <Link
                      href="/login?callbackUrl=/affiliates"
                      className="trl-pill px-6 py-3 rounded-full text-xs font-semibold text-trl-black bg-white border border-trl-black/12 hover:bg-trl-tealSoft/60 transition-colors"
                    >
                      Sign In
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
                    {affiliate.status === "approved" ? "Active Partner Account" : "Application Under Review"}
                  </h3>
                  <p className="text-sm text-trl-muted mb-6 max-w-sm mx-auto leading-relaxed">
                    {affiliate.status === "approved" &&
                      "Access your live partner dashboard to generate tracking links and inspect analytical conversions."}
                    {affiliate.status === "pending" &&
                      "Your partner application is currently undergoing manual review by our compliance team."}
                    {affiliate.status === "suspended" &&
                      "Your partner account is currently suspended. Please contact institutional support."}
                    {affiliate.status === "rejected" &&
                      "Your partner application was not approved for content compliance at this time."}
                  </p>
                  {affiliate.status === "approved" && (
                    <Link
                      href="/affiliates/dashboard"
                      className="trl-pill inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold text-white bg-trl-black hover:bg-trl-navy transition-all shadow-xs"
                    >
                      <span>Open Partner Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}

              {user && !affiliate && (
                <>
                  <div className="mb-6 pb-4 border-b border-trl-black/[0.07]">
                    <h3 className="font-display text-2xl text-trl-black font-normal">
                      Partner Application
                    </h3>
                    <p className="text-xs text-trl-muted mt-1">
                      Applying as <strong className="text-trl-black">{user.email}</strong>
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
          badgeText="Affiliate Program FAQ"
          title={
            <>
              Frequently Asked <span className="text-trl-tealDark italic font-normal">Questions</span>
            </>
          }
          subtitle="Key details regarding commission attribution, monthly disbursements, and content compliance."
          faqs={faqs}
        />

        {/* ========================================================= */}
        {/* 12. COMPLIANCE & LEGAL NOTICE                             */}
        {/* ========================================================= */}
        <section className="bg-[#F6F8FC] text-trl-muted py-10 sm:py-12 px-4 sm:px-6 border-t border-trl-black/[0.05]">
          <div className="max-w-4xl mx-auto text-center">
            <p className="about-fade text-xs leading-relaxed">
              <strong className="text-trl-black font-semibold">Research Use Only (RUO):</strong> All peptide formulations
              synthesized and distributed by True Science Lab are intended solely for in-vitro laboratory research, cellular
              assays, and analytical calibration. They are not pharmaceuticals, medical treatments, dietary supplements,
              or food additives, and are not intended for human or animal administration under any circumstances.
              Partners must fully abide by FTC disclosure guidelines and maintain accurate scientific attribution.
            </p>
          </div>
        </section>
      </AboutPageAnimator>

      <Footer />
    </main>
  );
}
