export const APP_ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  serviceDetail: (slug: string) => `/services/${slug}`,
  professions: "/professions",
  destinations: "/destinations",
  videos: "/videos",
  documents: "/documents",
  cvGuide: "/cv-guide",
  assessment: "/assessment",
  contact: "/contact",
  legal: "/legal",
} as const;
