import type { AtomTone } from "@/components/atoms/types";

export const statusPillToneClasses: Record<AtomTone, string> = {
  teal: "bg-brand-teal-soft text-brand-teal",
  accent: "bg-accent/12 text-accent",
  primary: "bg-secondary text-primary",
  gold: "bg-brand-gold-soft text-brand-gold",
  violet: "bg-brand-violet-soft text-brand-violet",
  muted: "bg-muted text-foreground",
  glass: "bg-black/60 text-white",
  youtube: "bg-[#DC2626] text-white",
  facebook: "bg-[#1565D8] text-white",
};

export const statusPillSizeClasses = {
  xs: "px-2.5 py-1 text-[11px]",
  sm: "px-3.5 py-1.5 text-xs",
} as const;
