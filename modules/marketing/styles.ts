import type { LegalPillarIconKey } from "@/modules/marketing/types";

export const founderMetricIconClasses = [
  "text-brand-teal bg-brand-teal-soft",
  "text-accent bg-accent/12",
  "text-primary bg-secondary",
  "text-brand-violet bg-brand-violet-soft",
] as const;

export const founderMetricValueClasses = [
  "text-brand-teal",
  "text-accent",
  "text-primary",
  "text-brand-violet",
] as const;

export const heroMetricColorClasses = [
  "text-primary",
  "text-accent",
  "text-brand-gold",
] as const;

export const legalPillarStyles: Record<
  LegalPillarIconKey,
  { bg: string; tagClass: string }
> = {
  shield: {
    bg: "bg-primary text-primary-foreground",
    tagClass: "bg-secondary text-primary",
  },
  key: {
    bg: "bg-accent text-white",
    tagClass: "bg-accent/12 text-accent",
  },
  lock: {
    bg: "bg-brand-gold text-white",
    tagClass: "bg-brand-gold-soft text-brand-gold",
  },
};
