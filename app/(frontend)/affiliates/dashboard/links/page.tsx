import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { getAffiliateForUser } from "@/lib/affiliate/getAffiliateForUser";
import { getBaseUrl } from "@/lib/getBaseUrl";
import CopyLinkButton from "@/components/affiliates/CopyLinkButton";

export const dynamic = "force-dynamic";

export default async function AffiliateLinksPage() {
  const user = await getPayloadUser();
  const affiliate = user ? await getAffiliateForUser(user.id) : null;
  const baseUrl = await getBaseUrl();

  if (!affiliate) return null;

  const referralLink = affiliate.referralSlug ? `${baseUrl}/?ref=${affiliate.referralSlug}` : null;

  return (
    <div className="space-y-6">
      <div className="bg-[#1B2522] border border-white/10 rounded-[22px] p-6 sm:p-8 shadow-2xs">
        <h2 className="text-xs font-bold tracking-wider text-white uppercase mb-2">
          Your Shareable Link
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm mb-4">
          This link opens our website. The listed period of{" "}
          <strong className="text-white">{affiliate.cookieDurationDays ?? 30} days</strong> creates no credit; your code does.
        </p>
        {referralLink ? (
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <p className="flex-1 font-mono text-xs sm:text-sm text-white break-all bg-[#121917] border border-white/10 rounded-xl px-4 py-3 select-all">
              {referralLink}
            </p>
            <CopyLinkButton value={referralLink} />
          </div>
        ) : (
          <p className="text-slate-400 text-xs sm:text-sm italic">
            Your link is not ready yet. Check this page later.
          </p>
        )}
      </div>

      <div className="bg-[#1B2522] border border-white/10 rounded-[22px] p-6 sm:p-8 shadow-2xs">
        <h2 className="text-xs font-bold tracking-wider text-white uppercase mb-2">
          Your Audience Discount Code
        </h2>
        <p className="text-slate-300 text-xs sm:text-sm mb-4">
          Give this code to readers to enter at checkout
          {affiliate.customerDiscount ? ` for a ${affiliate.customerDiscount}% discount` : ""} — you earn commission only when they enter it.
        </p>
        {affiliate.couponCode ? (
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <p className="flex-1 font-mono text-base sm:text-lg font-bold tracking-wider text-white bg-[#121917] border border-white/10 rounded-xl px-4 py-3">
              {affiliate.couponCode}
            </p>
            <CopyLinkButton value={affiliate.couponCode} />
          </div>
        ) : (
          <p className="text-slate-400 text-xs sm:text-sm italic">
            This account has no code yet. Please email our team.
          </p>
        )}
      </div>
    </div>
  );
}
