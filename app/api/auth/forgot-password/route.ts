import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body ?? {};

    if (!email) {
      return NextResponse.json({ error: "Enter your email." }, { status: 400 });
    }

    const payload = await getPayload({ config });

    // Always resolve the same way whether or not the account exists,
    // so this endpoint can't be used to enumerate registered emails.
    try {
      await payload.forgotPassword({
        collection: "users",
        data: { email },
        disableEmail: false,
      });
    } catch (innerError) {
      console.error("forgotPassword error (suppressed from client):", innerError);
    }

    return NextResponse.json({
      message: "We have emailed a reset link if that address is registered.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Request not completed. Please try again." },
      { status: 500 }
    );
  }
}
