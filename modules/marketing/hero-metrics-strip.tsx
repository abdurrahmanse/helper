"use client";

import { BadgeCheck, Globe2, Video } from "lucide-react";

const metricIcons = [Video, Globe2, BadgeCheck];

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
        const Icon = metricIcons[idx % metricIcons.length];
        return (
          <div key={m.label} className="space-y-1">
            <div className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-accent" />
              <p className="font-display text-2xl font-bold text-primary sm:text-3xl">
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
