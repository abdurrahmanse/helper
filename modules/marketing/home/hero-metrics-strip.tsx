"use client";

import { AnimatedMetricValue } from "@/components/atoms/animated-metric-value";
import type { HeroMetricsStripProps } from "@/modules/marketing/types";

const metricAccents = [
  { text: "text-primary", dot: "bg-primary" },
  { text: "text-accent", dot: "bg-accent" },
  { text: "text-brand-gold", dot: "bg-brand-gold" },
] as const;

export function HeroMetricsStrip({ metrics }: HeroMetricsStripProps) {
  return (
    <div className="grid grid-cols-3 divide-x divide-border/70 pt-3 sm:pt-4">
      {metrics.map((m, idx) => {
        const accent = metricAccents[idx % metricAccents.length];
        return (
          <div
            key={m.label}
            className={`min-w-0 space-y-1 ${idx === 0 ? "pr-3 sm:pr-5" : "px-3 sm:px-5"}`}
          >
            <div className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full ${accent.dot}`}
              />
              <p
                className={`truncate font-display text-xl font-extrabold leading-none xs:text-2xl sm:text-3xl ${accent.text}`}
              >
                <AnimatedMetricValue
                  value={m.value}
                  durationMs={1050 + idx * 180}
                />
              </p>
            </div>
            <p className="truncate text-xs font-semibold text-muted-foreground sm:text-[13px]">
              {m.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
