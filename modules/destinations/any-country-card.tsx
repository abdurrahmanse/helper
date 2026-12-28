"use client";

import Link from "next/link";
import { Globe2 } from "lucide-react";
import { ActionButton } from "@/components/shared";
import { useDestinationsPageConfigQuery } from "@/modules/marketing/page-config-hooks";

export function AnyCountryCard({ isBn }: { isBn: boolean }) {
  const { data: destConfig } = useDestinationsPageConfigQuery();
  const { anyCountryCard } = destConfig.pageData;

  return (
    <div className="col-span-full overflow-hidden rounded-3xl bg-secondary/60 p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal/15 px-3 py-1 text-xs font-bold text-brand-teal">
            <Globe2 className="h-3.5 w-3.5" />
            {isBn ? anyCountryCard.badge.bn : anyCountryCard.badge.en}
          </span>
          <h3 className="type-section text-foreground">
            {isBn ? anyCountryCard.title.bn : anyCountryCard.title.en}
          </h3>
          <p className="type-body">
            {isBn ? anyCountryCard.subtitle.bn : anyCountryCard.subtitle.en}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {anyCountryCard.quickCountries.map((country) => (
              <Link
                key={country.en}
                href="/contact"
                className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {isBn ? country.bn : country.en}
              </Link>
            ))}
          </div>
        </div>

        <div className="shrink-0">
          <ActionButton href="/contact" variant="accent" showArrow>
            {isBn ? anyCountryCard.cta.bn : anyCountryCard.cta.en}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
