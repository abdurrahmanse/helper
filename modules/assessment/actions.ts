"use server";

import {
  assessmentSchema,
  type AssessmentActionResult,
  type AssessmentFormValues,
} from "@/modules/assessment/schema";
import { sendDeskNotificationEmail } from "@/lib/notifications";

export async function submitAssessmentAction(
  payload: AssessmentFormValues
): Promise<AssessmentActionResult> {
  const parsed = assessmentSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please review the highlighted fields and try again.",
    };
  }

  const numericPin = String(Math.floor(100000 + Math.random() * 900000));
  const referenceCode = `HLP-${numericPin}`;

  await sendDeskNotificationEmail({
    subject: `[HELPER Assessment ${referenceCode}] ${parsed.data.fullName} — ${parsed.data.targetCountry}`,
    replyTo: parsed.data.email,
    text: [
      `Reference: ${referenceCode}`,
      `Name: ${parsed.data.fullName}`,
      `Email: ${parsed.data.email}`,
      `WhatsApp: ${parsed.data.whatsapp}`,
      `Profession: ${parsed.data.profession}`,
      `Experience: ${parsed.data.experienceYears} years`,
      `Target Country: ${parsed.data.targetCountry}`,
      `English Level: ${parsed.data.englishLevel}`,
      `Passport Ready: ${parsed.data.hasValidPassport ? "Yes" : "No"}`,
      "",
      parsed.data.notes || "(No additional notes)",
    ].join("\n"),
  });

  return {
    ok: true,
    referenceCode,
    message: `Thank you, ${parsed.data.fullName}. The HELPER guidance desk received your ${parsed.data.targetCountry} roadmap request.`,
  };
}
