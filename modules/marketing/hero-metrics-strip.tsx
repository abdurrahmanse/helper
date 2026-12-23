"use client";

import { BadgeCheck, Globe2, ShieldCheck } from "lucide-react";

const metricStyles = [
  { icon: ShieldCheck, color: "text-brand-teal" },
  { icon: BadgeCheck, color: "text-accent" },
  { icon: Globe2, color: "text-primary" },
];

interface MetricItem {
  readonly value: string;
  readonly label: string;
}

export function HeroMetricsStrip({
  metrics,
}: {
  metrics: readonly MetricItem[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 border-t border-border pt-6 xs:grid-cols-3">
      {metrics.map((m, idx) => {
        const { icon: Icon, color } = metricStyles[idx % metricStyles.length];
        return (
          <div key={m.label} className="space-y-1">
            <div className="flex items-center gap-2">
              <Icon className={`h-4 w-4 ${color}`} />
              <p className={`font-display text-2xl font-extrabold sm:text-3xl ${color}`}>
                {m.value}
              </p>
            </div>
            <p className="text-xs font-medium text-muted-foreground">{m.label}</p>
          </div>
        );
      })}
    </div>
  );
}
