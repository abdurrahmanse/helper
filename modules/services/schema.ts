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
  summary: z.string(),
  turnaround: z.string(),
  deliverables: z.array(z.string()),
  highlight: z.string().optional(),
  image: z.string(),
  audience: z.string(),
  steps: z.array(z.string()),
});

export const serviceListSchema = z.array(serviceItemSchema);
