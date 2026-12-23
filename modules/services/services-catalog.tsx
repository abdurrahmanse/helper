"use client";

import * as React from "react";
import { useServicesQuery } from "@/modules/services/hooks";
import type { ServiceItem } from "@/modules/services/types";
import { ServiceCard } from "@/modules/services/service-card";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";
import { useLocale } from "@/providers/locale-provider";
import { servicesPageData } from "@/data";

type ServiceCategoryFilter = "all" | ServiceItem["category"];

export function ServicesCatalog() {
  const [category, setCategory] = React.useState<ServiceCategoryFilter>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: items = [], isPending, isError, refetch } = useServicesQuery();

  const options = React.useMemo(
    () =>
      servicesPageData.categories.map((cat) => ({
        value: cat.value as ServiceCategoryFilter,
        label: isBn ? cat.labelBn : cat.label,
      })),
    [isBn]
  );

  const filtered = React.useMemo(
    () =>
      category === "all"
        ? items
        : items.filter((item) => item.category === category),
    [items, category]
  );

  return (
    <div className="space-y-8">
      <FilterPills options={options} value={category} onChange={setCategory} />

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </QueryBoundary>
    </div>
  );
}
