import { z } from "zod";

export const serviceCategorySchema = z.enum([
  "cv",
  "documents",
  "credentialing",
  "applications",
]);

export const serviceItemSchema = z.object({
  id: z.string(),
  category: serviceCategorySchema,
  title: z.string(),
  titleBn: z.string().optional(),
  summary: z.string(),
  summaryBn: z.string().optional(),
  turnaround: z.string(),
  deliverables: z.array(z.string()),
  highlight: z.string().optional(),
  image: z.string(),
  audience: z.string(),
  steps: z.array(z.string()),
});

export const serviceListSchema = z.array(serviceItemSchema);
