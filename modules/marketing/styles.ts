import type { LegalPillarIconKey } from "@/modules/marketing/types";

export const founderMetricIconClasses = [
  "text-brand-teal bg-brand-teal/10",
  "text-accent bg-accent/10",
  "text-primary bg-primary/10",
  "text-brand-violet bg-brand-violet/10",
] as const;

export const founderMetricValueClasses = [
  "text-brand-teal",
  "text-accent",
  "text-primary",
  "text-brand-violet",
] as const;

export const heroMetricColorClasses = [
  "text-brand-teal",
  "text-accent",
  "text-primary",
] as const;

export const legalPillarStyles: Record<
  LegalPillarIconKey,
  { bg: string; tagClass: string }
> = {
  shield: {
    bg: "bg-primary text-primary-foreground",
    tagClass: "bg-brand-teal-soft text-brand-teal",
  },
  key: {
    bg: "bg-accent text-white",
    tagClass: "bg-accent/10 text-accent",
  },
  lock: {
    bg: "bg-brand-gold text-white",
    tagClass: "bg-brand-gold/12 text-brand-gold",
  },
};
