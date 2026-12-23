"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Globe2, Timer } from "lucide-react";
import { useDestinationsQuery } from "@/modules/destinations/hooks";
import type { DestinationCorridor } from "@/modules/destinations/types";
import { useLocale } from "@/providers/locale-provider";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";
import { destinationsPageData } from "@/data";

type RegionFilter = "all" | DestinationCorridor["region"];

const corridorImages: Record<string, string> = {
  uk: "/images/country-uk-europe.jpg",
  germany: "/images/visual-europe-uk.svg",
  uae: "/images/country-gulf-canada.jpg",
  saudi: "/images/visual-gulf-canada.svg",
  canada: "/images/country-gulf-canada.jpg",
  japan: "/images/visual-engineering-tech.svg",
};

export function DestinationsGrid() {
  const [region, setRegion] = React.useState<RegionFilter>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const {
    data: items = [],
    isPending,
    isError,
    refetch,
  } = useDestinationsQuery();

  const regionOptions = React.useMemo(
    () =>
      destinationsPageData.regions.map((r) => ({
        value: r.value as RegionFilter,
        label: isBn ? r.labelBn : r.label,
      })),
    [isBn]
  );

  const filtered = React.useMemo(
    () =>
      region === "all"
        ? items
        : items.filter((item) => item.region === region),
    [items, region]
  );

  const { galleryHeading, anyCountryCard, cardLabels } = destinationsPageData;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <Compass className="h-3.5 w-3.5" />
            {isBn ? galleryHeading.badge.bn : galleryHeading.badge.en}
          </span>
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {isBn ? galleryHeading.title.bn : galleryHeading.title.en}
          </h2>
        </div>

        <FilterPills
          options={regionOptions}
          value={region}
          onChange={setRegion}
        />
      </div>

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href="/contact"
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
            >
              {/* Full-bleed destination visual */}
              <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                <Image
                  src={corridorImages[item.id] ?? "/images/visual-europe-uk.svg"}
                  alt={`${item.country} career corridor`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />

                {/* Region glass pill */}
                <span className="absolute left-3.5 top-3.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-md">
                  {item.region}
                </span>

                {/* Flag code badge */}
                <span className="absolute right-3.5 top-3.5 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                  {item.flagCode}
                </span>

                {/* Country & Visa overlay at bottom of visual */}
                <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-bold text-white">
                      {isBn && item.countryBn ? item.countryBn : item.country}
                    </h3>
                    <p className="truncate text-xs text-white/80">
                      {isBn && item.visaProgramBn
                        ? item.visaProgramBn
                        : item.visaProgram}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Ultra-minimal footer strip */}
              <div className="flex items-center justify-between gap-2 px-5 py-3.5">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  {item.topRoles.slice(0, 2).map((role) => (
                    <span
                      key={role}
                      className="truncate rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground"
                    >
                      {role}
                    </span>
                  ))}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-muted-foreground">
                  <Timer className="h-3.5 w-3.5 text-brand-teal" />~
                  {item.processingWeeks}{" "}
                  {isBn ? cardLabels.weeks.bn : cardLabels.weeks.en}
                </span>
              </div>
            </Link>
          ))}

          {/* Open Worldwide "Any Other Country?" Visual Card */}
          <Link
            href="/contact"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-dashed border-brand-teal/40 bg-brand-teal/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal hover:bg-brand-teal/10 hover:shadow-xl"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal text-white shadow-sm">
                  <Globe2 className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-brand-teal/15 px-3 py-1 text-[11px] font-bold text-brand-teal">
                  {isBn ? anyCountryCard.badge.bn : anyCountryCard.badge.en}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {isBn ? anyCountryCard.title.bn : anyCountryCard.title.en}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {isBn
                    ? anyCountryCard.subtitle.bn
                    : anyCountryCard.subtitle.en}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-brand-teal/20 pt-4 text-xs font-bold text-brand-teal">
              <span>{isBn ? anyCountryCard.cta.bn : anyCountryCard.cta.en}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal text-white transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </QueryBoundary>
    </div>
  );
}
