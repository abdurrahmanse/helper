import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  FileBadge2,
  FileText,
  ShieldCheck,
  Stethoscope,
  Wrench,
} from "lucide-react";

const capColors = {
  primary: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  teal: "bg-brand-teal text-white",
  gold: "bg-brand-gold text-white",
  violet: "bg-brand-violet text-white",
} as const;

const skillIcons = {
  health: Stethoscope,
  cv: FileText,
  tech: Cpu,
  docs: FileBadge2,
  trades: Wrench,
  shield: ShieldCheck,
} as const;

export function SkillCapTag({
  href,
  label,
  icon,
  tone,
}: {
  href: string;
  label: string;
  icon: keyof typeof skillIcons;
  tone: keyof typeof capColors;
}) {
  const Icon = skillIcons[icon];

  return (
    <Link
      href={href}
      className="group mr-3 inline-flex shrink-0 items-center overflow-hidden rounded-2xl bg-card transition-transform duration-200 hover:-translate-y-0.5"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center ${capColors[tone]}`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex items-center gap-2 px-3.5 py-2 font-display text-xs font-bold text-foreground sm:text-sm">
        <span>{label}</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
      </span>
    </Link>
  );
}
