"use client";

import { BadgeCheck, Globe2, Video } from "lucide-react";

const metricStyles = [
  { icon: Video, color: "text-accent" },
  { icon: Globe2, color: "text-teal" },
  { icon: BadgeCheck, color: "text-gold" },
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
              <p className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                {m.value}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">{m.label}</p>
          </div>
        );
      })}
    </div>
  );
}
