export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const mainNavItems: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    description: "CV preparation, direct application tutorials & visa guidance",
  },
  {
    label: "Professions",
    href: "/professions",
    description: "Doctors, nurses, engineers, IT, hospitality & skilled trades",
  },
  {
    label: "Country Guides",
    href: "/destinations",
    description: "UK, Germany, UAE, Saudi Arabia, Canada & Japan pathways",
  },
  {
    label: "CV Studio",
    href: "/cv-guide",
    description: "Interactive ATS checklist & section prioritizer",
  },
  {
    label: "Documents",
    href: "/documents",
    description: "Passport, PCC, attestation & visa readiness tracker",
  },
];

export const footerColumns = [
  {
    title: "Guidance",
    links: [
      { label: "Services & Support", href: "/services" },
      { label: "CV Studio", href: "/cv-guide" },
      { label: "Document Tracker", href: "/documents" },
      { label: "Readiness Assessment", href: "/assessment" },
    ],
  },
  {
    title: "Career Resources",
    links: [
      { label: "Doctors & Physicians", href: "/professions" },
      { label: "Nurses & Healthcare", href: "/professions" },
      { label: "Engineering & IT", href: "/professions" },
      { label: "Hospitality & Trades", href: "/professions" },
    ],
  },
  {
    title: "Country Guides",
    links: [
      { label: "United Kingdom", href: "/destinations" },
      { label: "Germany & EU", href: "/destinations" },
      { label: "UAE & Saudi Arabia", href: "/destinations" },
      { label: "Canada & Japan", href: "/destinations" },
    ],
  },
] as const;
