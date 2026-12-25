"use client";

import { KeyRound, Lock, ShieldCheck } from "lucide-react";

const iconMap = {
  shield: { icon: ShieldCheck, bg: "bg-primary text-primary-foreground", tagClass: "bg-brand-teal-soft text-brand-teal" },
  key: { icon: KeyRound, bg: "bg-accent text-white", tagClass: "bg-accent/10 text-accent" },
  lock: { icon: Lock, bg: "bg-brand-gold text-white", tagClass: "bg-brand-gold/12 text-brand-gold" },
} as const;

export interface LegalPillarItem {
  iconKey: keyof typeof iconMap;
  tag: string;
  title: string;
  text: string;
}

export function LegalPillarsGrid({
  pillars,
}: {
  pillars: readonly LegalPillarItem[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {pillars.map((pillar) => {
        const meta = iconMap[pillar.iconKey];
        const Icon = meta.icon;
        return (
          <div
            key={pillar.title}
            className="flex flex-col justify-between gap-5 rounded-3xl bg-card p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${meta.bg}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${meta.tagClass}`}
              >
                {pillar.tag}
              </span>
            </div>

            <div className="space-y-1.5">
              <h2 className="type-card text-foreground">{pillar.title}</h2>
              <p className="type-body">{pillar.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
