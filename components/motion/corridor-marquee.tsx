"use client";

import { Compass } from "lucide-react";
import { marqueeData } from "@/data/site-content";
import { useLocale } from "@/providers/locale-provider";

export function CorridorMarquee() {
  const { locale } = useLocale();
  const items = marqueeData[locale];

  return (
    <div className="relative overflow-hidden border-b border-border bg-muted/80 py-3 text-foreground">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/85"
          >
            <Compass
              className={
                idx % 2 === 0 ? "h-3.5 w-3.5 text-accent" : "h-3.5 w-3.5 text-teal"
              }
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
