"use client";

import { CheckCircle2, Eye, Globe2, ShieldCheck } from "lucide-react";
import {
  founderMetricIconClasses,
  founderMetricValueClasses,
} from "@/modules/marketing/styles";
import type { FounderMetricsGridProps } from "@/modules/marketing/types";

const metricIcons = [Eye, Globe2, CheckCircle2, ShieldCheck];

export function FounderMetricsGrid({ metrics }: FounderMetricsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
      {metrics.map((m, idx) => {
        const Icon = metricIcons[idx % metricIcons.length];
        return (
          <div
            key={m.label}
            className="flex flex-col gap-2 rounded-2xl bg-card p-3.5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-xl ${founderMetricIconClasses[idx % founderMetricIconClasses.length]}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div>
              <p
                className={`font-display text-xl font-extrabold ${founderMetricValueClasses[idx % founderMetricValueClasses.length]}`}
              >
                {m.value}
              </p>
              <p className="text-[11px] leading-tight text-muted-foreground">
                {m.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
