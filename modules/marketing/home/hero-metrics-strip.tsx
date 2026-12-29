"use client";

import { BadgeCheck, Globe2, ShieldCheck } from "lucide-react";
import { AnimatedMetricValue } from "@/components/atoms/animated-metric-value";
import type { HeroMetricsStripProps } from "@/modules/marketing/types";

const metricStyles = [
  {
    icon: ShieldCheck,
    text: "text-primary",
    iconBg: "bg-primary/12 text-primary",
    bar: "bg-primary",
  },
  {
    icon: BadgeCheck,
    text: "text-accent",
    iconBg: "bg-accent/12 text-accent",
    bar: "bg-accent",
  },
  {
    icon: Globe2,
    text: "text-brand-gold",
    iconBg: "bg-brand-gold-soft text-brand-gold",
    bar: "bg-brand-gold",
  },
] as const;

export function HeroMetricsStrip({ metrics }: HeroMetricsStripProps) {
  return (
    <div className="grid grid-cols-3 gap-2.5 pt-3 xs:gap-3 sm:gap-4 sm:pt-4">
      {metrics.map((m, idx) => {
        const style = metricStyles[idx % metricStyles.length];
        const Icon = style.icon;
        return (
          <div
            key={m.label}
            className="group relative flex min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-2xl bg-card p-3 transition-transform duration-200 hover:-translate-y-0.5 sm:p-4"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl sm:h-8 sm:w-8 ${style.iconBg}`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span
                aria-hidden="true"
                className={`h-1 w-6 rounded-full ${style.bar}`}
              />
            </div>

            <div className="min-w-0 space-y-0.5">
              <p
                className={`truncate font-display text-xl font-extrabold leading-none xs:text-2xl sm:text-3xl ${style.text}`}
              >
                <AnimatedMetricValue
                  value={m.value}
                  durationMs={1050 + idx * 180}
                />
              </p>
              <p className="truncate text-xs font-semibold text-muted-foreground sm:text-[13px]">
                {m.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
