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

export const supportConfigSchema = z.object({
  phoneDisplay: z.string(),
  phoneHref: z.string(),
  trigger: z.object({
    bn: z.object({
      ariaLabel: z.string(),
      title: z.string(),
      subtitle: z.string(),
    }),
    en: z.object({
      ariaLabel: z.string(),
      title: z.string(),
      subtitle: z.string(),
    }),
  }),
  card: z.object({
    bn: z.object({
      name: z.string(),
      prompt: z.string(),
      startChat: z.string(),
      defaultMsg: z.string(),
    }),
    en: z.object({
      name: z.string(),
      prompt: z.string(),
      startChat: z.string(),
      defaultMsg: z.string(),
    }),
  }),
  quickTopics: z.array(
    z.object({
      id: z.enum(["cv", "docs", "jobs"]),
      tone: z.string(),
      label: z.string(),
      labelBn: z.string(),
      msg: z.string(),
      msgBn: z.string(),
    })
  ),
});

export const legalContentSchema = z.object({
  banner: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    badge: z.string(),
  }),
  pillars: z.array(
    z.object({
      iconKey: z.enum(["shield", "key", "lock"]),
      tag: z.string(),
      title: z.string(),
      text: z.string(),
    })
  ),
  doTitle: z.string(),
  doList: z.array(z.string()),
  dontTitle: z.string(),
  dontList: z.array(z.string()),
});

export const marqueeDataSchema = z.object({
  tickets: z.array(
    z.object({
      code: z.string(),
      label: z.string(),
      labelBn: z.string(),
      tag: z.string(),
      tagBn: z.string(),
      tone: z.enum(["primary", "accent", "teal", "gold", "violet"]),
      href: z.string(),
    })
  ),
  skills: z.array(
    z.object({
      label: z.string(),
      labelBn: z.string(),
      icon: z.enum(["health", "cv", "tech", "docs", "trades", "shield"]),
      tone: z.enum(["primary", "accent", "teal", "gold", "violet"]),
      href: z.string(),
    })
  ),
});

export const savingsRegionsSchema = z.array(
  z.object({
    id: z.enum(["europe", "gcc", "north-america", "asia"]),
    label: z.string(),
    labelBn: z.string(),
    brokerCostBdt: z.number(),
    legalCostBdt: z.number(),
    note: z.string(),
    noteBn: z.string(),
  })
);

export const journeyPagesSchema = z.record(
  z.string(),
  z.object({
    href: z.string(),
    title: z.string(),
    titleBn: z.string(),
    subtitle: z.string(),
    subtitleBn: z.string(),
    tone: z.enum(["primary", "accent", "teal", "gold", "violet"]),
  })
);

export const toolsUiCopySchema = z.object({
  savingsCalculator: z.object({
    eyebrow: z.string(),
    title: z.string(),
    brokerLabel: z.string(),
    legalLabel: z.string(),
    savedLabel: z.string(),
    routeLabel: z.string(),
  }),
  documentTracker: z.object({
    title: z.string(),
    subtitlePrefix: z.string(),
    doneLabel: z.string(),
    printLabel: z.string(),
    resetLabel: z.string(),
    resetToast: z.string(),
    completeToast: z.string(),
  }),
  scamChecker: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    cta: z.string(),
    highRiskTitle: z.string(),
    highRiskBody: z.string(),
    cautionTitle: z.string(),
    cautionBody: z.string(),
    safeTitle: z.string(),
    safeBody: z.string(),
  }),
});

export type SupportConfigData = z.infer<typeof supportConfigSchema>;
export type LegalContentData = z.infer<typeof legalContentSchema>;
export type MarqueeData = z.infer<typeof marqueeDataSchema>;
export type SavingsRegionsData = z.infer<typeof savingsRegionsSchema>;
export type JourneyPagesData = z.infer<typeof journeyPagesSchema>;
export type ToolsUiCopyData = z.infer<typeof toolsUiCopySchema>;
