import { z } from "zod";

export const documentChecklistItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(["identity", "education", "licensing", "attestation"]),
  requiredFor: z.string(),
  tip: z.string(),
});

export const documentChecklistSchema = z.array(documentChecklistItemSchema);

export const scamRedFlagItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  labelBn: z.string(),
});

export const scamRedFlagListSchema = z.array(scamRedFlagItemSchema);
export type ScamRedFlagItem = z.infer<typeof scamRedFlagItemSchema>;
