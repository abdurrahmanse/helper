/**
 * Centralized REST API Endpoint Contract.
 * When `NEXT_PUBLIC_API_URL` is configured in `.env.local`, every module
 * repository automatically fetches/mutates against these endpoints with
 * runtime Zod validation — zero UI component changes required.
 */
export const API_ENDPOINTS = {
  i18n: {
    dictionary: (locale: string) => `/i18n/${encodeURIComponent(locale)}`,
  },
  services: {
    list: "/services",
    detail: (slug: string) => `/services/${encodeURIComponent(slug)}`,
  },
  professions: {
    list: "/professions",
  },
  destinations: {
    list: "/destinations",
  },
  media: {
    videos: "/videos",
    channels: "/channels",
  },
  documents: {
    list: "/documents",
    scamChecks: "/documents/scam-checks",
  },
  cvGuide: {
    config: "/cv-guide",
  },
  profile: {
    founder: "/profile",
  },
  marketing: {
    freeTools: "/tools",
    costComparison: "/cost-comparison",
    support: "/support",
    legal: "/legal",
    marquee: "/marquee",
    savingsCalculator: "/savings-calculator",
    journey: "/journey",
    toolsCopy: "/tools-copy",
    siteCopy: "/site-copy",
    pageConfig: (page: string) => `/page-config/${encodeURIComponent(page)}`,
  },
  inquiries: {
    create: "/inquiries",
  },
  assessments: {
    create: "/assessments",
  },
} as const;
