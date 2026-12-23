import { z } from "zod";

export const contactInquirySchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  topic: z.string().min(3, "Mention your profession & target country."),
  message: z.string().min(10, "Please share a brief note."),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;

export const contactResponseSchema = z.object({
  ok: z.boolean(),
  message: z.string(),
});

export type ContactInquiryResponse = z.infer<typeof contactResponseSchema>;

export const officialPortalSchema = z.object({
  name: z.string(),
  region: z.string(),
  regionBn: z.string(),
  role: z.string(),
  roleBn: z.string(),
  url: z.string(),
});

export const officialPortalListSchema = z.array(officialPortalSchema);

export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameBn: z.string(),
  initials: z.string(),
  role: z.string(),
  roleBn: z.string(),
  quote: z.string(),
  quoteBn: z.string(),
});

export const testimonialListSchema = z.array(testimonialSchema);
export type TestimonialItem = z.infer<typeof testimonialSchema>;
