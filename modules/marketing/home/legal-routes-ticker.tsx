"use client";

import { Globe2 } from "lucide-react";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { legalRouteTickerItems } from "@/data";
import { useLocale } from "@/providers/locale-provider";

export function LegalRoutesTicker() {
  const { locale } = useLocale();
  const items = legalRouteTickerItems[locale];
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Legal global career routes from Bangladesh"
      className="overflow-hidden bg-secondary/65 py-3"
    >
      <div className="animate-marquee flex w-max items-center gap-4">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card px-4 py-1.5 text-xs font-bold text-foreground"
          >
            {idx % 2 === 0 ? (
              <BdFlagIcon className="h-3 w-4" />
            ) : (
              <Globe2 className="h-3.5 w-3.5 text-primary" />
            )}
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
