"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { revalidatePath } from "next/cache";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { getAffiliateForUser } from "@/lib/affiliate/getAffiliateForUser";
import type { AffiliateSettings } from "@/lib/types/affiliate";
import { sendTrackedEmail } from "@/lib/email/sendTrackedEmail";
import { generateAdminPayoutRequestEmail } from "@/lib/email/templates/affiliate";
import { ADMIN_EMAIL } from "@/lib/email/layout";

// Must match the options in PayoutRequestForm and collections/PayoutRequests.ts.
const METHOD_LABELS = {
  paypal: "PayPal",
  bank_transfer: "Bank transfer (ACH)",
  crypto: "Crypto (USDC / USDT)",
} as const;
type PayoutMethod = keyof typeof METHOD_LABELS;

export type PayoutFormState = {
  success: boolean;
  error?: string;
};

export async function submitPayoutRequest(
  _prevState: PayoutFormState,
  formData: FormData
): Promise<PayoutFormState> {
  const user = await getPayloadUser();
  if (!user) return { success: false, error: "Please log in first." };

  const affiliate = await getAffiliateForUser(user.id);
  if (!affiliate || affiliate.status !== "approved") {
    return { success: false, error: "You need partner approval first." };
  }

  const amount = Number(formData.get("amount"));
  const payoutMethod = String(formData.get("payoutMethod") ?? "");
  const payoutDetails = String(formData.get("payoutDetails") ?? "").trim();

  if (!amount || amount <= 0) {
    return { success: false, error: "Enter an amount greater than zero." };
  }
  if (!Object.hasOwn(METHOD_LABELS, payoutMethod)) {
    return { success: false, error: "Method unavailable. Email us." };
  }
  if (!payoutDetails) {
    return { success: false, error: "Enter the account details for your payout." };
  }

  try {
    const payload = await getPayload({ config });

    // One open request at a time, so the same balance can't be asked for twice.
    const open = await payload.count({
      collection: "payout-requests",
      where: { and: [{ affiliate: { equals: affiliate.id } }, { status: { in: ["pending", "approved"] } }] },
      overrideAccess: true,
    });
    if (open.totalDocs > 0) {
      return { success: false, error: "You already have a payout request waiting. You can send another once it is paid." };
    }

    let minimumThreshold = affiliate.minimumPayoutThreshold;
    if (typeof minimumThreshold !== "number") {
      const settings = (await payload
        .findGlobal({ slug: "affiliate-settings" })
        .catch(() => null)) as AffiliateSettings | null;
      minimumThreshold = settings?.defaultMinimumPayoutThreshold ?? 50;
    }

    if (amount < minimumThreshold) {
      return {
        success: false,
        error: `The smallest payout is $${minimumThreshold.toFixed(2)}.`,
      };
    }

    const availableBalance = affiliate.totalCommissionApproved ?? 0;
    if (amount > availableBalance) {
      return {
        success: false,
        error: `That is more than your approved balance of $${availableBalance.toFixed(2)}.`,
      };
    }

    await payload.create({
      collection: "payout-requests",
      data: {
        affiliate: Number(affiliate.id),
        amount,
        payoutMethod: payoutMethod as PayoutMethod,
        payoutDetails,
        status: "pending",
      },
      overrideAccess: true,
    });

    const adminNotice = generateAdminPayoutRequestEmail({
      affiliateName: affiliate.displayName || `Partner #${affiliate.id}`,
      affiliateEmail: user.email,
      amount,
      payoutMethod: METHOD_LABELS[payoutMethod as PayoutMethod],
      payoutDetails,
    });
    void sendTrackedEmail({ to: ADMIN_EMAIL, subject: adminNotice.subject, html: adminNotice.html });

    revalidatePath("/affiliates/dashboard/payouts");
    return { success: true };
  } catch (err) {
    console.error("Failed to submit payout request:", err);
    return { success: false, error: "That didn't work. Please try again." };
  }
}
