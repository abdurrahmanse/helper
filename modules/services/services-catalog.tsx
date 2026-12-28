"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useServicesQuery } from "@/modules/services/hooks";
import type { ServiceCategoryFilter } from "@/modules/services/types";
import { serviceBentoSpanClasses } from "@/modules/services/styles";
import { ServiceCard } from "@/modules/services/service-card";
import { ServicePillarsStrip } from "@/modules/services/service-pillars-strip";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";
import { useLocale } from "@/providers/locale-provider";
import { useServicesPageConfigQuery } from "@/modules/marketing/page-config-hooks";

export function ServicesCatalog() {
  const [category, setCategory] = React.useState<ServiceCategoryFilter>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: svcConfig } = useServicesPageConfigQuery();
  const servicesPageData = svcConfig.pageData;
  const { data: items = [], isPending, isError, refetch } = useServicesQuery();

  const options = React.useMemo(
    () =>
      servicesPageData.categories.map((cat) => ({
        value: cat.value as ServiceCategoryFilter,
        label: isBn ? cat.labelBn : cat.label,
      })),
    [servicesPageData.categories, isBn]
  );

  const filtered = React.useMemo(
    () =>
      category === "all"
        ? items
        : items.filter((item) => item.category === category),
    [items, category]
  );

  const isBentoMode = category === "all";

  return (
    <div className="space-y-10">
      <ServicePillarsStrip
        activeCategory={category}
        onSelect={setCategory}
        isBn={isBn}
      />

      <FilterPills options={options} value={category} onChange={setCategory} />

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
      >
        <div
          className={
            isBentoMode
              ? "grid gap-5 md:grid-cols-2 lg:grid-cols-12"
              : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {filtered.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={
                isBentoMode
                  ? serviceBentoSpanClasses[idx % serviceBentoSpanClasses.length]
                  : ""
              }
            >
              <ServiceCard
                service={service}
                index={idx}
                featured={isBentoMode && (idx === 0 || idx === 3)}
              />
            </motion.div>
          ))}
        </div>
      </QueryBoundary>
    </div>
  );
}
