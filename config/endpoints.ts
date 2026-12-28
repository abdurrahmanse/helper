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
    bookmark: (slug: string) => `/services/${encodeURIComponent(slug)}/bookmark`,
    requestGuidance: (slug: string) =>
      `/services/${encodeURIComponent(slug)}/guidance-request`,
  },
  professions: {
    list: "/professions",
    bookmark: (id: string) => `/professions/${encodeURIComponent(id)}/bookmark`,
  },
  destinations: {
    list: "/destinations",
    bookmark: (id: string) => `/destinations/${encodeURIComponent(id)}/bookmark`,
  },
  media: {
    videos: "/videos",
    channels: "/channels",
    bookmarkVideo: (id: string) => `/videos/${encodeURIComponent(id)}/bookmark`,
    trackView: (id: string) => `/videos/${encodeURIComponent(id)}/views`,
  },
  documents: {
    list: "/documents",
    scamChecks: "/documents/scam-checks",
    toggleItem: (id: string) => `/documents/${encodeURIComponent(id)}/toggle`,
    resetProgress: "/documents/progress",
    submitScamCheck: "/documents/scam-checks/audit",
  },
  cvGuide: {
    config: "/cv-guide",
    saveOrder: "/cv-guide/order",
    toggleRule: (id: string) => `/cv-guide/rules/${encodeURIComponent(id)}/toggle`,
    resetStudio: "/cv-guide/reset",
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
    saveLocale: "/preferences/locale",
    saveSavingsEstimate: "/tools/savings-estimates",
    trackSupportEvent: "/support/events",
  },
  inquiries: {
    create: "/inquiries",
  },
  assessments: {
    create: "/assessments",
  },
} as const;
