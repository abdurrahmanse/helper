import type { NavIconName, NavItem } from "@/config/types";

export type { NavIconName, NavItem };

export const mainNavItems: NavItem[] = [
  { label: "Home", labelBn: "হোম", href: "/", icon: "home" },
  { label: "About", labelBn: "পরিচিতি", href: "/about", icon: "about" },
  { label: "Services", labelBn: "সার্ভিস", href: "/services", icon: "services" },
  { label: "Professions", labelBn: "পেশা", href: "/professions", icon: "professions" },
  { label: "Destinations", labelBn: "দেশসমূহ", href: "/destinations", icon: "destinations" },
  { label: "Videos", labelBn: "ভিডিও", href: "/videos", icon: "videos" },
];
