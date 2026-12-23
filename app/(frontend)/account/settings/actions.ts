"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { revalidatePath } from "next/cache";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { sendTrackedEmail } from "@/lib/email/sendTrackedEmail";
import {
  generatePasswordChangedEmail,
  generateAdminPasswordChangedEmail,
} from "@/lib/email/templates/passwordSecurity";
import { ADMIN_EMAIL } from "@/lib/email/layout";

type ActionResult = { success: true } | { success: false; error: string };

export async function updateProfile(formData: FormData): Promise<ActionResult> {
  try {
    const user = await getPayloadUser();
    if (!user) return { success: false, error: "Please log in first." };

    const firstName = (formData.get("firstName") as string) || "";
    const lastName = (formData.get("lastName") as string) || "";
    const phone = (formData.get("phone") as string) || "";
    const acceptsMarketing = formData.get("acceptsMarketing") === "on";
    const orderSmsUpdates = formData.get("orderSmsUpdates") === "on";

    const payload = await getPayload({ config });

    await payload.update({
      collection: "users",
      id: user.id,
      data: {
        firstName,
        lastName,
        phone,
        acceptsMarketing,
        orderSmsUpdates,
      },
      overrideAccess: true,
    });

    revalidatePath("/account/settings");
    revalidatePath("/account");
    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "That didn't work. Please try again.",
    };
  }
}

export async function updatePassword(
  currentPassword: string,
  newPassword: string
): Promise<ActionResult> {
  try {
    const user = await getPayloadUser();
    if (!user) return { success: false, error: "Please log in first." };

    if (!currentPassword || !newPassword) {
      return { success: false, error: "Enter your old and new passwords." };
    }
    if (newPassword.length < 8) {
      return {
        success: false,
        error: "Choose a password of 8 characters or more.",
      };
    }

    const payload = await getPayload({ config });

    try {
      await payload.login({
        collection: "users",
        data: { email: user.email, password: currentPassword },
        overrideAccess: true,
      });
    } catch {
      return { success: false, error: "Old password not recognized." };
    }

    await payload.update({
      collection: "users",
      id: user.id,
      data: { password: newPassword },
      overrideAccess: true,
    });

    const changed = generatePasswordChangedEmail();
    void sendTrackedEmail({ to: user.email, subject: changed.subject, html: changed.html });
    const adminAlert = generateAdminPasswordChangedEmail(user.email);
    void sendTrackedEmail({ to: ADMIN_EMAIL, subject: adminAlert.subject, html: adminAlert.html });

    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "That didn't work. Please try again.",
    };
  }
}
