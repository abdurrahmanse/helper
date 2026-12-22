"use server";

import { z } from "zod";

const contactActionSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  topic: z.string().min(3),
  message: z.string().min(10),
});

export type ContactPayload = z.infer<typeof contactActionSchema>;

export async function submitContactInquiry(payload: ContactPayload) {
  const parsed = contactActionSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check all fields and try again.",
    };
  }

  // Hook point for Resend / email provider or CRM webhook:
  // if (process.env.RESEND_API_KEY) { ... }
  return {
    ok: true,
    message: `Thank you, ${parsed.data.name}! Your inquiry has been received by the HELPER desk.`,
  };
}
