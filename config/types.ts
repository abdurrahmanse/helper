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
