export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const mainNavItems: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    description: "CV drafting, passport handling, attestation & filing",
  },
  {
    label: "Professions",
    href: "/professions",
    description: "Doctors, nurses, engineers, IT & skilled trades",
  },
  {
    label: "Destinations",
    href: "/destinations",
    description: "UK, Germany, Gulf, Canada, Australia & Japan",
  },
  {
    label: "CV Studio",
    href: "/cv-guide",
    description: "Interactive ATS checklist & section prioritizer",
  },
  {
    label: "Documents",
    href: "/documents",
    description: "Track your passport, clearance & attestation packet",
  },
];

export const footerColumns = [
  {
    title: "Facilitation",
    links: [
      { label: "All Services", href: "/services" },
      { label: "CV Studio", href: "/cv-guide" },
      { label: "Document Tracker", href: "/documents" },
      { label: "Readiness Assessment", href: "/assessment" },
    ],
  },
  {
    title: "Pathways",
    links: [
      { label: "Medical & Doctors", href: "/professions" },
      { label: "Nursing & Care", href: "/professions" },
      { label: "Engineering & IT", href: "/professions" },
      { label: "Hospitality & Trades", href: "/professions" },
    ],
  },
  {
    title: "Corridors",
    links: [
      { label: "United Kingdom", href: "/destinations" },
      { label: "Germany & EU", href: "/destinations" },
      { label: "Gulf & Middle East", href: "/destinations" },
      { label: "Canada & Australia", href: "/destinations" },
    ],
  },
] as const;
