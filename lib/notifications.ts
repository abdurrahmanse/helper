import { siteConfig } from "@/config/site";

export interface DeskEmailPayload {
  subject: string;
  replyTo?: string;
  text: string;
}

/**
 * Sends a transactional notification email via Brevo REST API (free tier: 300/day)
 * when BREVO_API_KEY is configured. Gracefully no-ops in local/demo mode.
 */
export async function sendDeskNotificationEmail(
  payload: DeskEmailPayload
): Promise<{ delivered: boolean; provider: "brevo" | "local" }> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    return { delivered: false, provider: "local" };
  }

  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || siteConfig.email;
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL?.trim() || receiverEmail;
  const senderName =
    process.env.BREVO_SENDER_NAME?.trim() || "HELPER Desk";

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: receiverEmail, name: "Abdur Rahman" }],
        ...(payload.replyTo ? { replyTo: { email: payload.replyTo } } : {}),
        subject: payload.subject,
        textContent: payload.text,
      }),
    });

    return { delivered: response.ok, provider: "brevo" };
  } catch {
    return { delivered: false, provider: "brevo" };
  }
}
