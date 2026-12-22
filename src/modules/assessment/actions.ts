"use server";

import {
  assessmentSchema,
  type AssessmentActionResult,
  type AssessmentFormValues,
} from "@/src/modules/assessment/schema";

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

  // Simulated desk intake reference generation (replace with DB / CRM insert)
  const numericPin = String(Math.floor(100000 + Math.random() * 900000));

  return {
    ok: true,
    referenceCode: `PP-${numericPin}`,
    message: `Thank you, ${parsed.data.fullName}. Our Dhaka facilitation desk received your ${parsed.data.targetCountry} roadmap request.`,
  };
}
