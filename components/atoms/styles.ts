import type { AtomTone } from "@/components/atoms/types";

export const statusPillToneClasses: Record<AtomTone, string> = {
  teal: "bg-brand-teal-soft text-brand-teal",
  accent: "bg-accent/10 text-accent",
  primary: "bg-primary/10 text-primary",
  gold: "bg-brand-gold/10 text-brand-gold",
  violet: "bg-brand-violet/10 text-brand-violet",
  muted: "bg-muted text-foreground",
  glass: "bg-white/15 text-white backdrop-blur-md",
  youtube: "bg-[#DC2626] text-white",
  facebook: "bg-[#1877F2] text-white",
};

export const statusPillSizeClasses = {
  xs: "px-2.5 py-1 text-[11px]",
  sm: "px-3.5 py-1.5 text-xs",
} as const;
