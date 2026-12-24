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

export const founderProfileSchema = z.object({
  eyebrow: z.string(),
  name: z.string(),
  role: z.string(),
  headline: z.string(),
  bio: z.string(),
  locationBadge: z.string(),
  metrics: z.array(z.object({ value: z.string(), label: z.string() })),
  howIServe: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    items: z.array(z.object({ title: z.string(), text: z.string() })),
  }),
  principles: z.object({
    eyebrow: z.string(),
    title: z.string(),
    promiseTitle: z.string(),
    promiseText: z.string(),
    items: z.array(
      z.object({ num: z.string(), title: z.string(), text: z.string() })
    ),
  }),
  workflow: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    steps: z.array(
      z.object({
        num: z.string(),
        title: z.string(),
        tag: z.string(),
        image: z.string(),
      })
    ),
  }),
  creatorHub: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    youtubeTag: z.string(),
    youtubeTitle: z.string(),
    facebookTag: z.string(),
    facebookTitle: z.string(),
    impactTitle: z.string(),
    impactSub: z.string(),
  }),
});

export type FounderProfileData = z.infer<typeof founderProfileSchema>;

export const freeToolsSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  openLabel: z.string(),
  tools: z.array(
    z.object({
      id: z.string(),
      href: z.string(),
      icon: z.string(),
      badge: z.string(),
      title: z.string(),
      caption: z.string(),
      image: z.string(),
    })
  ),
});

export type FreeToolsData = z.infer<typeof freeToolsSchema>;

export const costComparisonSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  brokerTitle: z.string(),
  brokerBadge: z.string(),
  brokerPoints: z.array(z.string()),
  legalTitle: z.string(),
  legalBadge: z.string(),
  legalPoints: z.array(z.string()),
});

export type CostComparisonData = z.infer<typeof costComparisonSchema>;
