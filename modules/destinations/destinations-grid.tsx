"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Globe2, MapPin, Timer } from "lucide-react";
import { useDestinationsQuery } from "@/modules/destinations/hooks";
import type { DestinationCorridor } from "@/modules/destinations/types";
import { useLocale } from "@/providers/locale-provider";
import { ActionButton, FilterPills, QueryBoundary } from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";
import { cn } from "@/lib/utils";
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
  const isPanoramicMode = region === "all";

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
        <div
          className={
            isPanoramicMode
              ? "grid gap-5 md:grid-cols-2 lg:grid-cols-12"
              : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {filtered.map((item, idx) => {
            const isHeroWide = isPanoramicMode && idx < 2;
            const spanClass = isPanoramicMode
              ? isHeroWide
                ? "lg:col-span-6"
                : "lg:col-span-6 xl:col-span-3"
              : "";

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={spanClass}
              >
                <Link
                  href="/contact"
                  className={cn(
                    "group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl",
                    isHeroWide ? "min-h-88 sm:min-h-96" : "min-h-76"
                  )}
                >
                  <Image
                    src={
                      corridorImages[item.id] ?? "/images/visual-europe-uk.svg"
                    }
                    alt={`${item.country} career corridor`}
                    fill
                    sizes={
                      isHeroWide
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 768px) 100vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#080D16]/95 via-[#080D16]/45 to-[#080D16]/15" />

                  {/* Top region & flag bar */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-md">
                      <MapPin className="h-3 w-3 text-accent" />
                      {item.region}
                    </span>
                    <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
                      {item.flagCode}
                    </span>
                  </div>

                  {/* Bottom visual content overlay */}
                  <div className="relative z-10 space-y-3 p-5">
                    <div>
                      <h3
                        className={cn(
                          "font-display font-bold leading-snug text-white transition-colors group-hover:text-amber-200",
                          isHeroWide ? "text-2xl" : "text-lg"
                        )}
                      >
                        {isBn && item.countryBn
                          ? item.countryBn
                          : item.country}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
                        {isBn && item.visaProgramBn
                          ? item.visaProgramBn
                          : item.visaProgram}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-3">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                          <Timer className="h-3 w-3 text-emerald-300" />~
                          {item.processingWeeks}{" "}
                          {isBn ? cardLabels.weeks.bn : cardLabels.weeks.en}
                        </span>
                        {item.topRoles[0] && (
                          <span className="truncate rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
                            {item.topRoles[0]}
                          </span>
                        )}
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D1117] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* Full-Width Open Worldwide "Any Other Country?" Interactive Card */}
          <div className="col-span-full overflow-hidden rounded-3xl border-2 border-dashed border-brand-teal/40 bg-brand-teal/6 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal/15 px-3 py-1 text-xs font-bold text-brand-teal">
                  <Globe2 className="h-3.5 w-3.5" />
                  {isBn ? anyCountryCard.badge.bn : anyCountryCard.badge.en}
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {isBn ? anyCountryCard.title.bn : anyCountryCard.title.en}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isBn
                    ? anyCountryCard.subtitle.bn
                    : anyCountryCard.subtitle.en}
                </p>

                {/* Interactive quick country chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {anyCountryCard.quickCountries.map((country) => (
                    <Link
                      key={country.en}
                      href="/contact"
                      className="rounded-full border border-brand-teal/25 bg-card px-3 py-1 text-xs font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-brand-teal hover:bg-brand-teal hover:text-white"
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
        </div>
      </QueryBoundary>
    </div>
  );
}
