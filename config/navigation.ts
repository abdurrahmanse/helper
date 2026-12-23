export type NavIconName =
  | "home"
  | "about"
  | "services"
  | "professions"
  | "destinations"
  | "videos";

export interface NavItem {
  label: string;
  labelBn: string;
  href: string;
  icon: NavIconName;
}

export const mainNavItems: NavItem[] = [
  { label: "Home", labelBn: "হোম", href: "/", icon: "home" },
  { label: "About", labelBn: "পরিচিতি", href: "/about", icon: "about" },
  { label: "Services", labelBn: "সার্ভিস", href: "/services", icon: "services" },
  { label: "Professions", labelBn: "পেশা", href: "/professions", icon: "professions" },
  { label: "Destinations", labelBn: "দেশসমূহ", href: "/destinations", icon: "destinations" },
  { label: "Videos", labelBn: "ভিডিও", href: "/videos", icon: "videos" },
];
