"use client";

import { ShieldCheck, TrendingUp } from "lucide-react";
import { BdFlagBackdrop, BdFlagIcon } from "@/components/shared";
import type { FounderMetricItem } from "@/modules/marketing/types";

export function CreatorImpactCard({
  title,
  subtitle,
  metrics,
  isBn,
}: {
  title: string;
  subtitle: string;
  metrics: readonly FounderMetricItem[];
  isBn: boolean;
}) {
  return (
    <div className="relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-3xl bg-card p-6">
      <BdFlagBackdrop variant="card" />

      <div className="relative z-10 space-y-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold text-primary">
          <BdFlagIcon />
          {isBn ? "বাংলাদেশের সেবায়" : "For Bangladesh"}
        </span>
        <h3 className="font-display text-xl font-bold text-foreground">
          {title}
        </h3>
        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <TrendingUp className="h-3.5 w-3.5 text-brand-teal" />
          {subtitle}
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-3 pt-4">
        {metrics.map((m, idx) => (
          <div key={m.label} className="rounded-2xl bg-background/85 p-3">
            <p
              className={`font-display text-lg font-extrabold ${
                idx % 2 === 0 ? "text-primary" : "text-accent"
              }`}
            >
              {m.value}
            </p>
            <p className="text-[11px] text-muted-foreground">{m.label}</p>
          </div>
        ))}
      </div>

      <p className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" />
        {isBn ? "১০০% দালালমুক্ত ও স্বচ্ছ" : "100% Broker-Free & Honest"}
      </p>
    </div>
  );
}
