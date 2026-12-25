"use client";

import { BadgeCheck, Globe2, ShieldCheck } from "lucide-react";
import { heroMetricColorClasses } from "@/modules/marketing/styles";
import type { HeroMetricsStripProps } from "@/modules/marketing/types";

const metricIcons = [ShieldCheck, BadgeCheck, Globe2];

export function HeroMetricsStrip({ metrics }: HeroMetricsStripProps) {
  return (
    <div className="grid grid-cols-3 gap-3 pt-4 sm:gap-5">
      {metrics.map((m, idx) => {
        const Icon = metricIcons[idx % metricIcons.length];
        const color = heroMetricColorClasses[idx % heroMetricColorClasses.length];
        return (
          <div key={m.label} className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <Icon className={`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${color}`} />
              <p className={`font-display text-xl font-extrabold sm:text-3xl ${color}`}>
                {m.value}
              </p>
            </div>
            <p className="text-[11px] font-medium text-muted-foreground sm:text-xs">
              {m.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
