"use client";

import { CheckCircle2, Eye, Globe2, ShieldCheck } from "lucide-react";
import { StatTile } from "@/components/atoms";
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
          <StatTile
            key={m.label}
            value={m.value}
            label={m.label}
            icon={<Icon className="h-4 w-4" />}
            iconClassName={
              founderMetricIconClasses[idx % founderMetricIconClasses.length]
            }
            valueClassName={
              founderMetricValueClasses[idx % founderMetricValueClasses.length]
            }
          />
        );
      })}
    </div>
  );
}
