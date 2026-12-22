import {
  Briefcase,
  Globe2,
  Home,
  Mail,
  PlaySquare,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import type { NavIconName } from "@/config/navigation";

const iconMap: Record<
  NavIconName | "contact",
  React.ComponentType<{ className?: string }>
> = {
  home: Home,
  videos: PlaySquare,
  services: Briefcase,
  professions: Stethoscope,
  destinations: Globe2,
  about: UserCheck,
  contact: Mail,
};

export function NavIcon({
  name,
  className = "h-3.5 w-3.5",
}: {
  name: NavIconName | "contact";
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} />;
}
