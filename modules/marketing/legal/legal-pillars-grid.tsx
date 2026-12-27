"use client";

import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import { legalPillarStyles } from "@/modules/marketing/styles";
import type { LegalPillarsGridProps } from "@/modules/marketing/types";

const iconMap = {
  shield: ShieldCheck,
  key: KeyRound,
  lock: Lock,
} as const;

export function LegalPillarsGrid({ pillars }: LegalPillarsGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {pillars.map((pillar) => {
        const Icon = iconMap[pillar.iconKey];
        const styles = legalPillarStyles[pillar.iconKey];
        return (
          <div
            key={pillar.title}
            className="flex flex-col justify-between gap-5 rounded-3xl bg-card p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles.bg}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${styles.tagClass}`}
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
