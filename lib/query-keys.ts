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
  marketing: {
    portals: ["marketing", "portals"] as const,
    testimonials: ["marketing", "testimonials"] as const,
  },
} as const;
