export const ROUTES = {
  home: "/",
  videos: "/videos",
  services: "/services",
  professions: "/professions",
  destinations: "/destinations",
  about: "/about",
  contact: "/contact",
  cvGuide: "/cv-guide",
  documents: "/documents",
  assessment: "/assessment",
} as const;

export const STORAGE_KEYS = {
  locale: "helper-locale",
  authToken: "helper-auth-token",
  documentChecklist: "probashpath-document-checklist-v1",
} as const;
