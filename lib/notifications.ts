import { siteConfig } from "@/config/site";

export interface DeskEmailPayload {
  subject: string;
  replyTo?: string;
  text: string;
}

/**
 * Sends a notification email via Resend REST API when RESEND_API_KEY is configured.
 * Gracefully no-ops in local/demo environments with zero runtime dependency overhead.
 */
export async function sendDeskNotificationEmail(
  payload: DeskEmailPayload
): Promise<{ delivered: boolean; provider: "resend" | "local" }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { delivered: false, provider: "local" };
  }

  const receiver = process.env.CONTACT_RECEIVER_EMAIL || siteConfig.email;
  const from =
    process.env.RESEND_FROM_EMAIL || "HELPER Desk <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [receiver],
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
      }),
    });

    return { delivered: response.ok, provider: "resend" };
  } catch {
    return { delivered: false, provider: "resend" };
  }
}
