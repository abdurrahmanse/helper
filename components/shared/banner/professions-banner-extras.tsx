"use client";

import {
  Cpu,
  HardHat,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { StatusPill, type AtomTone } from "@/components/atoms";

export function ProfessionsBannerExtras({ isBn }: { isBn: boolean }) {
  const chips: { icon: typeof Stethoscope; label: string; tone: AtomTone }[] = [
    { icon: Stethoscope, label: isBn ? "ডাক্তার ও নার্স" : "Healthcare", tone: "teal" },
    { icon: HardHat, label: isBn ? "ইঞ্জিনিয়ার" : "Engineering", tone: "accent" },
    { icon: Cpu, label: isBn ? "আইটি ও টেক" : "IT & Tech", tone: "primary" },
    { icon: UtensilsCrossed, label: isBn ? "হসপিটালিটি" : "Hospitality", tone: "gold" },
    { icon: Wrench, label: isBn ? "দক্ষ কারিগরি" : "Skilled Trades", tone: "violet" },
  ];

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {chips.map((c) => {
        const Icon = c.icon;
        return (
          <StatusPill key={c.label} tone={c.tone} icon={<Icon className="h-3.5 w-3.5" />}>
            {c.label}
          </StatusPill>
        );
      })}
    </div>
  );
}
