export interface NavItem {
  label: string;
  href: string;
}

export const mainNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Professions", href: "/professions" },
  { label: "Destinations", href: "/destinations" },
  { label: "About", href: "/about" },
];
