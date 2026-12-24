import { z } from "zod";

export const cvSectionBlockSchema = z.object({
  id: z.string(),
  title: z.string(),
  tag: z.string(),
  guidance: z.string(),
});

export const atsRuleItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  points: z.number(),
});

export const cvGuideConfigSchema = z.object({
  sections: z.array(cvSectionBlockSchema),
  rules: z.array(atsRuleItemSchema),
});

export type CvGuideConfig = z.infer<typeof cvGuideConfigSchema>;
