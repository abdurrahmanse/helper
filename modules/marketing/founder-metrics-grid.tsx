"use client";

import { CheckCircle2, Eye, Globe2, ShieldCheck } from "lucide-react";

const metricIcons = [Eye, Globe2, CheckCircle2, ShieldCheck];
const metricColors = [
  "text-brand-teal bg-brand-teal/10",
  "text-accent bg-accent/10",
  "text-primary bg-primary/10",
  "text-brand-violet bg-brand-violet/10",
];
const metricValueColors = [
  "text-brand-teal",
  "text-accent",
  "text-primary",
  "text-brand-violet",
];

interface MetricItem {
  value: string;
  label: string;
}

export function FounderMetricsGrid({
  metrics,
}: {
  metrics: readonly MetricItem[];
}) {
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
              className={`flex h-8 w-8 items-center justify-center rounded-xl ${metricColors[idx % metricColors.length]}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div>
              <p
                className={`font-display text-xl font-extrabold ${metricValueColors[idx % metricValueColors.length]}`}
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
