import { Activity, CheckCircle2, DollarSign, Link2, TrendingUp } from "lucide-react";

interface AffiliateBenefitsSectionProps {
  cookieDurationDays?: number;
  minimumPayoutThreshold?: number;
}

export default function AffiliateBenefitsSection({
  cookieDurationDays = 30,
  minimumPayoutThreshold = 50,
}: AffiliateBenefitsSectionProps) {
  const features = [
    {
      icon: Link2,
      topRightText: "LINK + COUPON\nCODE TRACKING",
      titleMain: "DUAL",
      titleSub: "ATTRIBUTION: LINK AND CODE BOTH TRACKED",
      description: `Most programs track a referral link and nothing else. We track both independently — your link carries a ${cookieDurationDays}-day cookie, and your personal discount code earns credit whenever someone uses it, with no expiry. You get paid whichever route the customer takes.`,
      badges: ["LINK TRACKING", "CODE TRACKING", "NEVER MISS A SALE"],
    },
    {
      icon: DollarSign,
      topRightText: "PAID ON EVERY\nQUALIFYING SALE",
      titleMain: `$${minimumPayoutThreshold}`,
      titleSub: "LOW PAYOUT THRESHOLD",
      description: `A payout threshold decides whether you actually get paid or merely accrue an unreleased balance. Programs that set it at $100+ mean smaller scientific creators wait months. Ours is $${minimumPayoutThreshold}, disbursed monthly.`,
      badges: ["NO EARNINGS CAP", "MONTHLY PAYOUTS", "LOW THRESHOLD"],
    },
    {
      icon: Activity,
      topRightText: "LIVE RESEARCH\nDASHBOARD",
      titleMain: "REAL-TIME",
      titleSub: "LIVE DATA, NOT A MONTHLY REPORT",
      description:
        "Clicks, conversions, and pending commissions update in your dashboard as they happen, so you can see what's converting while your research content is actively being read.",
      badges: ["LIVE CLICKS", "CONVERSION RATE", "PENDING EARNINGS"],
    },
    {
      icon: TrendingUp,
      topRightText: "BUILT-IN AUDIENCE\nSAVINGS",
      titleMain: "HIGH",
      titleSub: "A DISCOUNT YOUR AUDIENCE ACTUALLY USES",
      description:
        "Referred customers receive an authentic discount at checkout, so your recommendation delivers concrete laboratory value rather than just an empty tracking link.",
      badges: ["LOW FRICTION", "EASY SHARE", "BUILT TO CONVERT"],
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-24 border-y border-trl-black/[0.05]">
      <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
            Program Advantages
          </span>
          <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em]">
            What Sets Our Affiliate Program Apart
          </h2>
          <p className="about-fade text-[13.5px] sm:text-base text-trl-muted mt-2.5 leading-relaxed">
            Engineered specifically for scientific educators, biochemistry publishers, and peptide research communities.
          </p>
        </div>

        <div className="about-stagger grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="about-stagger-item trl-card p-6 sm:p-8 rounded-2xl sm:rounded-[22px] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-trl-navy rounded-2xl shadow-sm">
                    <Icon className="w-6 h-6 text-trl-teal" />
                  </div>
                  <div className="text-right">
                    <span className="font-ui text-[10px] font-semibold tracking-widest text-trl-tealDark uppercase whitespace-pre-line leading-tight block">
                      {feature.topRightText}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="font-display tracking-tight text-trl-black text-2xl sm:text-3xl mb-1">
                    {feature.titleMain}
                  </h3>
                  <h4 className="text-sm sm:text-base font-semibold text-trl-black tracking-wide leading-tight">
                    {feature.titleSub}
                  </h4>
                  <div className="w-10 h-0.5 bg-trl-black/15 mt-3 rounded-full" />
                </div>

                <p className="text-sm text-trl-muted leading-relaxed mb-6">
                  {feature.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-trl-black/[0.06]">
                  {feature.badges.map((badge, bIdx) => (
                    <div
                      key={bIdx}
                      className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-full border border-trl-black/[0.05]"
                    >
                      <CheckCircle2 className="w-3 h-3 text-trl-tealDark shrink-0" />
                      <span className="font-ui text-[9px] font-semibold text-trl-black tracking-wider uppercase">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
