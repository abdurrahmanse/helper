export const queryKeys = {
  i18n: {
    dictionary: (locale: string) => ["i18n", "dictionary", locale] as const,
  },
  services: {
    all: ["services"] as const,
    detail: (slug: string) => ["services", "detail", slug] as const,
  },
  professions: {
    all: ["professions"] as const,
    list: (sector: string) => ["professions", "list", sector] as const,
  },
  destinations: {
    all: ["destinations"] as const,
  },
  media: {
    all: ["media", "videos"] as const,
    list: (platform: string) => ["media", "videos", platform] as const,
    channels: ["media", "channels"] as const,
  },
  documents: {
    all: ["documents"] as const,
    scamChecks: ["documents", "scam-checks"] as const,
  },
  cvGuide: {
    config: ["cv-guide", "config"] as const,
  },
  profile: {
    founder: (locale: string) => ["profile", "founder", locale] as const,
  },
  marketing: {
    freeTools: (locale: string) => ["marketing", "free-tools", locale] as const,
    costComparison: (locale: string) =>
      ["marketing", "cost-comparison", locale] as const,
    support: ["marketing", "support"] as const,
    legal: (locale: string) => ["marketing", "legal", locale] as const,
    marquee: ["marketing", "marquee"] as const,
    savingsCalculator: ["marketing", "savings-calculator"] as const,
    journey: ["marketing", "journey"] as const,
    toolsCopy: (locale: string) => ["marketing", "tools-copy", locale] as const,
    siteCopy: (locale: string) => ["marketing", "site-copy", locale] as const,
    pageConfig: (page: string) => ["marketing", "page-config", page] as const,
  },
} as const;
