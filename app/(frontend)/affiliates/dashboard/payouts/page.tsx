import { getPayload } from "payload";
import config from "@payload-config";
import { Inbox } from "lucide-react";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { getAffiliateForUser } from "@/lib/affiliate/getAffiliateForUser";
import type { AffiliateSettings, PayoutRequest } from "@/lib/types/affiliate";
import { formatDate, formatUsd } from "@/lib/types/affiliate";
import PayoutRequestForm from "@/components/affiliates/PayoutRequestForm";

export const dynamic = "force-dynamic";

const statusStyles: Record<string, string> = {
  pending: "text-amber-300 bg-amber-500/10 border-amber-400/30",
  approved: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
  paid: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30 font-bold",
  rejected: "text-rose-300 bg-rose-500/10 border-rose-400/30",
};

export default async function AffiliatePayoutsPage() {
  const user = await getPayloadUser();
  const affiliate = user ? await getAffiliateForUser(user.id) : null;

  let payoutRequests: PayoutRequest[] = [];
  let minimumThreshold = affiliate?.minimumPayoutThreshold ?? 50;

  if (affiliate) {
    try {
      const payload = await getPayload({ config });
      const [result, settings] = await Promise.all([
        payload.find({
          collection: "payout-requests",
          where: { affiliate: { equals: affiliate.id } },
          sort: "-createdAt",
          limit: 100,
          overrideAccess: true,
        }),
        typeof affiliate.minimumPayoutThreshold !== "number"
          ? (payload.findGlobal({ slug: "affiliate-settings" }).catch(() => null) as Promise<AffiliateSettings | null>)
          : Promise.resolve(null),
      ]);
      payoutRequests = (result.docs ?? []) as unknown as PayoutRequest[];
      if (settings?.defaultMinimumPayoutThreshold) {
        minimumThreshold = settings.defaultMinimumPayoutThreshold;
      }
    } catch (err) {
      console.error("Failed to load payout requests:", err);
      payoutRequests = [];
    }
  }

  return (
    <div className="space-y-6">
      {/* Available balance card */}
      <div className="bg-[#1B2522] border border-white/10 rounded-[22px] p-6 sm:p-8 shadow-2xs">
        <h2 className="text-xs font-bold tracking-wider text-white uppercase mb-1">
          Available to Request
        </h2>
        <p className="text-3xl font-serif text-white font-normal mb-1">
          {formatUsd(affiliate?.totalCommissionApproved)}
        </p>
        <p className="text-xs text-slate-400">
          Approved commission you can include in a payout request.
        </p>
      </div>

      {/* Request payout */}
      <div className="bg-[#1B2522] border border-white/10 rounded-[22px] p-6 sm:p-8 shadow-2xs">
        <h2 className="text-xs font-bold tracking-wider text-white uppercase mb-6">
          Request a Payout
        </h2>
        <PayoutRequestForm minimumThreshold={minimumThreshold} />
      </div>

      {/* Payout history */}
      <div className="bg-[#1B2522] border border-white/10 rounded-[22px] p-6 sm:p-8 shadow-2xs">
        <h2 className="text-xs font-bold tracking-wider text-white uppercase mb-6">
          Payout History
        </h2>
        {payoutRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-12">
            <div className="w-12 h-12 rounded-full bg-[#0B0F0E]/5 border border-[#0B0F0E]/10 flex items-center justify-center text-white mb-3">
              <Inbox className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-bold text-white mb-1">No Requests Yet</h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm">
              Your payout requests and their current status will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-[#121917]">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {payoutRequests.map((req) => (
                  <tr key={req.id} className="border-b border-white/10 text-slate-200 hover:bg-[#121917]/50 transition-colors">
                    <td className="py-3.5 px-4 text-xs font-medium">{formatDate(req.createdAt)}</td>
                    <td className="py-3.5 px-4 text-xs font-mono font-bold text-white">{formatUsd(req.amount)}</td>
                    <td className="py-3.5 px-4 text-xs">
                      {{ paypal: "PayPal", bank_transfer: "Bank transfer", crypto: "Crypto" }[req.payoutMethod] ?? req.payoutMethod}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                          statusStyles[req.status ?? "pending"] ?? statusStyles.pending
                        }`}
                      >
                        {req.status ?? "pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
