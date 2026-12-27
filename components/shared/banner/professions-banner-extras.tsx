"use client";

import {
  Cpu,
  HardHat,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { StatusPill, type AtomTone } from "@/components/atoms";
import { useI18n } from "@/providers/locale-provider";
import type { DictionaryKey } from "@/i18n";

const professionChips: {
  icon: typeof Stethoscope;
  key: DictionaryKey;
  tone: AtomTone;
}[] = [
  { icon: Stethoscope, key: "banners.professions.healthcare", tone: "teal" },
  { icon: HardHat, key: "banners.professions.engineering", tone: "accent" },
  { icon: Cpu, key: "banners.professions.itTech", tone: "primary" },
  { icon: UtensilsCrossed, key: "banners.professions.hospitality", tone: "gold" },
  { icon: Wrench, key: "banners.professions.trades", tone: "violet" },
];

export function ProfessionsBannerExtras() {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {professionChips.map((c) => {
        const Icon = c.icon;
        return (
          <StatusPill key={c.key} tone={c.tone} icon={<Icon className="h-3.5 w-3.5" />}>
            {t(c.key)}
          </StatusPill>
        );
      })}
    </div>
  );
}
