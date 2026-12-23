"use client";

import * as React from "react";
import { useProfessionsQuery } from "@/modules/professions/hooks";
import type { ProfessionSector } from "@/modules/professions/types";
import { ProfessionCard } from "@/modules/professions/profession-card";
import { CardGridSkeleton } from "@/components/skeletons";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { useLocale } from "@/providers/locale-provider";
import { professionsPageData } from "@/data";

type SectorFilter = "all" | ProfessionSector;

export function ProfessionsExplorer() {
  const [sector, setSector] = React.useState<SectorFilter>("all");
  const { locale } = useLocale();
  const {
    data: items = [],
    isPending,
    isError,
    refetch,
  } = useProfessionsQuery(sector);

  const options = React.useMemo(
    () =>
      professionsPageData.sectors.map((s) => ({
        value: s.value as SectorFilter,
        label: locale === "bn" ? s.labelBn : s.label,
      })),
    [locale]
  );

  return (
    <div className="space-y-8">
      <FilterPills options={options} value={sector} onChange={setSector} />

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ProfessionCard key={item.id} item={item} />
          ))}
        </div>
      </QueryBoundary>
    </div>
  );
}
