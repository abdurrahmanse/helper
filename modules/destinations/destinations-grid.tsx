"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useDestinationsQuery } from "@/modules/destinations/hooks";
import type { DestinationCorridor } from "@/modules/destinations/types";
import { DestinationCard } from "@/modules/destinations/destination-card";
import { AnyCountryCard } from "@/modules/destinations/any-country-card";
import { useLocale } from "@/providers/locale-provider";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";
import { useDestinationsPageConfigQuery } from "@/modules/marketing/page-config-hooks";

type RegionFilter = "all" | DestinationCorridor["region"];

export function DestinationsGrid() {
  const [region, setRegion] = React.useState<RegionFilter>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: destConfig } = useDestinationsPageConfigQuery();
  const destinationsPageData = destConfig.pageData;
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
    [destinationsPageData.regions, isBn]
  );

  const filtered = React.useMemo(
    () =>
      region === "all"
        ? items
        : items.filter((item) => item.region === region),
    [items, region]
  );

  const { galleryHeading } = destinationsPageData;
  const isPanoramicMode = region === "all";

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <Compass className="h-3.5 w-3.5" />
            {isBn ? galleryHeading.badge.bn : galleryHeading.badge.en}
          </span>
          <h2 className="type-section text-foreground">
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
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={spanClass}
              >
                <DestinationCard
                  item={item}
                  isBn={isBn}
                  isHeroWide={isHeroWide}
                />
              </motion.div>
            );
          })}

          <AnyCountryCard isBn={isBn} />
        </div>
      </QueryBoundary>
    </div>
  );
}
