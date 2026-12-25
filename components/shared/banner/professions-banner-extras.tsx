"use client";

import {
  Cpu,
  HardHat,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";

export function ProfessionsBannerExtras({ isBn }: { isBn: boolean }) {
  const chips = [
    { icon: Stethoscope, label: isBn ? "ডাক্তার ও নার্স" : "Healthcare", color: "text-brand-teal bg-brand-teal-soft" },
    { icon: HardHat, label: isBn ? "ইঞ্জিনিয়ার" : "Engineering", color: "text-accent bg-accent/10" },
    { icon: Cpu, label: isBn ? "আইটি ও টেক" : "IT & Tech", color: "text-primary bg-primary/10" },
    { icon: UtensilsCrossed, label: isBn ? "হসপিটালিটি" : "Hospitality", color: "text-brand-gold bg-brand-gold/10" },
    { icon: Wrench, label: isBn ? "দক্ষ কারিগরি" : "Skilled Trades", color: "text-brand-violet bg-brand-violet/10" },
  ];

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {chips.map((c) => {
        const Icon = c.icon;
        return (
          <span
            key={c.label}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${c.color}`}
          >
            <Icon className="h-3.5 w-3.5" />
            {c.label}
          </span>
        );
      })}
    </div>
  );
}
