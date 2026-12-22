import { z } from "zod";

export const professionSectorSchema = z.enum([
  "healthcare",
  "engineering",
  "technology",
  "hospitality",
  "trades",
]);

export const professionSchema = z.object({
  id: z.string(),
  title: z.string(),
  titleBn: z.string().optional(),
  sector: professionSectorSchema,
  demandLevel: z.enum(["Very High", "High", "Growing"]),
  topDestinations: z.array(z.string()),
  keyExamsOrLicenses: z.array(z.string()),
  avgMonthlySalaryUSD: z.number(),
  typicalTimelineMonths: z.number(),
  summary: z.string(),
  summaryBn: z.string().optional(),
});

export const professionListSchema = z.array(professionSchema);
