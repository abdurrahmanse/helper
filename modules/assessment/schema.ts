import { z } from "zod";

export const assessmentSchema = z.object({
  fullName: z.string().min(3, "Please enter your full name as on your NID/Passport."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(10, "Enter a valid Bangladesh phone / WhatsApp number."),
  profession: z.enum([
    "doctor",
    "nurse",
    "allied-health",
    "engineer",
    "software-it",
    "hospitality",
    "skilled-trade",
  ]),
  targetCountry: z.enum([
    "Any Country",
    "United Kingdom",
    "Germany",
    "UAE",
    "Saudi Arabia",
    "Canada",
    "Australia",
    "Japan",
  ]),
  experienceYears: z.string().min(1, "Please select your experience level."),
  hasValidPassport: z.boolean(),
  notes: z.string().max(600, "Keep notes under 600 characters.").optional(),
});

export type AssessmentFormValues = z.infer<typeof assessmentSchema>;

export const assessmentResponseSchema = z.object({
  ok: z.boolean(),
  referenceCode: z.string().optional(),
  message: z.string(),
});

export type AssessmentActionResult = z.infer<typeof assessmentResponseSchema>;
