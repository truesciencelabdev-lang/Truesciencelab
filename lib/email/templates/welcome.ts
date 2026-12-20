import { SITE_URL } from "@/lib/siteUrl";
import { escapeHtml } from "../escapeHtml";

const ADMIN_EMAIL = process.env.SUPPORT_EMAIL ?? "";
const LOGO_URL = `${SITE_URL}/assets/brand/tsl-logo-mark.png`;

const featureRow = (badgeBg: string, badgeColor: string, symbol: string, title: string, desc: string) => `
  <tr>
    <td style="padding:0 0 16px 0;vertical-align:top;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td width="36" style="vertical-align:top;padding-top:2px;">
            <div style="width:28px;height:28px;border-radius:999px;background-color:${badgeBg};color:${badgeColor};font-size:13px;font-weight:700;line-height:28px;text-align:center;">${symbol}</div>
          </td>
          <td style="vertical-align:top;padding-left:10px;">
            <p style="margin:0 0 2px 0;font-size:14.5px;font-weight:600;color:#111518;line-height:1.4;">${title}</p>
            <p style="margin:0;font-size:13.5px;color:#55606E;line-height:1.55;">${desc}</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>`;

export function generateWelcomeEmail(firstName: string): { subject: string; html: string } {
  const safeName = firstName ? escapeHtml(firstName.trim()) : "";
  const greetingName = safeName || "Researcher";
  const subject = "Welcome to True Science Lab";

  const supportLine = ADMIN_EMAIL
    ? `Questions? Reply to this email or contact <a href="mailto:${escapeHtml(ADMIN_EMAIL)}" style="color:#2EE6B8;text-decoration:underline;">${escapeHtml(ADMIN_EMAIL)}</a>.`
    : "Questions? Simply reply to this email and our support desk will assist you.";

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F2F5FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2F5FA;padding:32px 14px;">
      <tr>
        <td align="center">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #E5E9F2;border-radius:22px;overflow:hidden;box-shadow:0 14px 36px rgba(10,25,48,0.07);">

            <!-- Minimal Top Brand Bar -->
            <tr>
              <td style="padding:22px 28px 14px 28px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="vertical-align:middle;">
                      <a href="${SITE_URL}" target="_blank" style="text-decoration:none;display:inline-flex;align-items:center;">
                        <img src="${LOGO_URL}" alt="True Science Lab" width="28" height="28" style="width:28px;height:28px;object-fit:contain;border-radius:7px;vertical-align:middle;background-color:#0A1930;padding:3px;" />
                        <span style="margin-left:9px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#111518;vertical-align:middle;">True Science Lab</span>
                      </a>
                    </td>
                    <td align="right" style="vertical-align:middle;">
                      <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#E3FBF4;color:#0F3D33;font-size:10.5px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">Research Use Only</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Pastel Hero Banner (Reference-Inspired) -->
            <tr>
              <td style="padding:6px 28px 0 28px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-radius:18px;background:linear-gradient(125deg,#E3FBF4 0%,#CBE5FC 54%,#E8E5FF 100%);background-color:#E3FBF4;">
                  <tr>
                    <td align="center" style="padding:34px 20px;">
                      <div style="display:inline-block;width:68px;height:68px;border-radius:20px;background-color:#0A1930;box-shadow:0 12px 28px rgba(10,25,48,0.22);text-align:center;line-height:68px;">
                        <img src="${LOGO_URL}" alt="True Science Lab" width="42" height="42" style="width:42px;height:42px;object-fit:contain;vertical-align:middle;" />
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Centered Welcome Title & Subtitle -->
            <tr>
              <td align="center" style="padding:28px 32px 24px 32px;">
                <h1 style="margin:0 0 10px 0;font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:400;letter-spacing:-0.02em;line-height:1.15;color:#111518;">
                  Welcome${safeName ? `, ${safeName}` : ""}
                </h1>
                <p style="margin:0;font-size:15px;color:#55606E;line-height:1.6;max-width:420px;">
                  We&apos;re glad to have you at True Science Lab—your workspace for verified peptides and lot-level analytical documentation.
                </p>
              </td>
            </tr>

            <!-- Subtle Hairline Divider -->
            <tr>
              <td style="padding:0 32px;">
                <div style="height:1px;background-color:#EAEEF5;"></div>
              </td>
            </tr>

            <!-- Personal Greeting + Highlighted Name Pill + Feature Highlights -->
            <tr>
              <td style="padding:26px 32px 30px 32px;">
                <p style="margin:0 0 16px 0;font-size:15px;color:#111518;">
                  Dear <span style="display:inline-block;padding:2px 9px;border-radius:7px;background-color:#E8F1FE;color:#1D4ED8;font-weight:600;font-size:14px;">${greetingName}</span>,
                </p>

                <p style="margin:0 0 22px 0;font-size:15px;color:#334155;line-height:1.7;">
                  Your True Science Lab account is now active. Everything is set up so your laboratory can browse lyophilized compounds, inspect batch Certificates of Analysis, and manage orders from one clean portal.
                </p>

                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
                  ${featureRow(
                    "#E3FBF4",
                    "#0F3D33",
                    "&#10003;",
                    "Lot-Matched Certificates of Analysis",
                    "Verify RP-HPLC purity and ESI-MS identity reports matched directly to each vial lot."
                  )}
                  ${featureRow(
                    "#E8F1FE",
                    "#1D4ED8",
                    "&#9889;",
                    "Faster Repeat Ordering &amp; Tracking",
                    "Save shipping details, review past orders, and monitor dispatch status in real time."
                  )}
                  ${featureRow(
                    "#EFEBFD",
                    "#4338CA",
                    "&#10052;",
                    "Cold-Chain Lyophilized Handling",
                    "Vacuum-sealed Type-1 borosilicate vials stored and dispatched from our US facility."
                  )}
                </table>

                <!-- Pill CTA Buttons -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:10px;">
                  <tr>
                    <td align="center" style="padding:6px 0;">
                      <a href="${SITE_URL}/shop" style="display:inline-block;padding:13px 28px;border-radius:999px;background-color:#111518;color:#ffffff;text-decoration:none;font-size:13.5px;font-weight:600;margin:4px;">Browse Catalog &rarr;</a>
                      <a href="${SITE_URL}/certificates" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#ffffff;color:#111518;border:1px solid #D5DCE6;text-decoration:none;font-size:13.5px;font-weight:600;margin:4px;">View COA Portal</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Clean Midnight Navy Footer -->
            <tr>
              <td style="background-color:#0A1930;padding:26px 32px;text-align:center;">
                <p style="margin:0 0 6px 0;font-size:13px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#ffffff;">
                  True Science Lab
                </p>
                <p style="margin:0 0 12px 0;font-size:12px;color:#CBD5E1;line-height:1.5;">
                  ${supportLine}
                </p>
                <p style="margin:0;font-size:11px;color:#94A3B8;line-height:1.6;">
                  Strictly for in-vitro laboratory research use only. Not for human, clinical, or veterinary consumption.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html };
}
