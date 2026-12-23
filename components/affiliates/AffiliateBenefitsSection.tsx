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
      topRightText: "YOUR PERSONAL PARTNER CODE",
      titleMain: "CODE",
      titleSub: "ONE CODE CREDITS YOU AT CHECKOUT",
      description: `Commission is credited when a buyer enters your personal code at checkout. The program also lists a ${cookieDurationDays}-day referral period, but it neither creates credit nor limits the code. Orders placed later still count when the buyer enters your code.`,
      badges: ["CODE CREDIT", "NO EXPIRY", "USED AT CHECKOUT"],
    },
    {
      icon: DollarSign,
      topRightText: "REQUEST IT IN YOUR DASHBOARD",
      titleMain: `$${minimumPayoutThreshold}`,
      titleSub: "MINIMUM PAYOUT",
      description: `Commission joins your approved balance when the hold period ends. Nothing is sent out by itself. Our staff pay from that balance once it reaches $${minimumPayoutThreshold}, on request.`,
      badges: ["NO UPPER LIMIT", "ON REQUEST", "FREE SIGNUP"],
    },
    {
      icon: Activity,
      topRightText: "YOUR PARTNER FIGURES",
      titleMain: "DASHBOARD",
      titleSub: "CREDITED ORDERS AND COMMISSION",
      description:
        "See how many orders used your code, the revenue they brought in, and how much commission is pending, approved, or paid. Each credited order is listed.",
      badges: ["CONVERSIONS", "ORDER SUBTOTALS", "PAYOUT HISTORY"],
    },
    {
      icon: TrendingUp,
      topRightText: "SAVINGS FOR READERS",
      titleMain: "SAVE",
      titleSub: "BUYERS PAY LESS WITH YOUR CODE",
      description:
        "A researcher who enters your code at checkout gets the partner discount on that order. Commission is based on the reduced subtotal.",
      badges: ["BUYER SAVES", "ONE CODE", "LOWER SUBTOTAL"],
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-24 border-y border-trl-black/[0.05]">
      <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="font-ui inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-trl-tealSoft text-trl-tealDark text-[11px] font-semibold uppercase tracking-[0.12em] mb-3">
            Program Benefits
          </span>
          <h2 className="about-fade font-display text-[28px] sm:text-4xl font-normal text-trl-black tracking-[-0.03em]">
            Four Features of the Partner Program
          </h2>
          <p className="about-fade text-[13.5px] sm:text-base text-trl-muted mt-2.5 leading-relaxed">
            The basics for science educators, biochemistry writers, and peptide research groups.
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
