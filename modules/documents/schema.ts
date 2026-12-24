import { z } from "zod";

export const documentChecklistItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(["identity", "education", "licensing", "attestation"]),
  requiredFor: z.string(),
  tip: z.string(),
});

export const documentChecklistSchema = z.array(documentChecklistItemSchema);
