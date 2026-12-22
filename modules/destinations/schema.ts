import { z } from "zod";

export const destinationSchema = z.object({
  id: z.string(),
  country: z.string(),
  countryBn: z.string().optional(),
  region: z.enum(["Europe", "Middle East", "Asia-Pacific", "North America"]),
  flagCode: z.string(),
  visaProgram: z.string(),
  visaProgramBn: z.string().optional(),
  avgMonthlySalaryUSD: z.number(),
  processingWeeks: z.number(),
  topRoles: z.array(z.string()),
  languageRequirement: z.string(),
  attestationNote: z.string(),
});

export const destinationListSchema = z.array(destinationSchema);
