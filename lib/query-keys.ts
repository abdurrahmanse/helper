export const queryKeys = {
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
  },
  documents: {
    all: ["documents"] as const,
  },
  cvGuide: {
    config: ["cv-guide", "config"] as const,
  },
  profile: {
    founder: (locale: string) => ["profile", "founder", locale] as const,
  },
} as const;
