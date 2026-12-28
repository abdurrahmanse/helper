"use client";

import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { useServicesQuery, ServiceCard } from "@/modules/services";
import {
  ActionButton,
  QueryBoundary,
  Section,
  SectionHeader,
} from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";

export function ServicesSection() {
  const { locale } = useLocale();
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.services;
  const { data: items = [], isPending, isError, refetch } = useServicesQuery();

  return (
    <Section id="services" containerClassName="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
        <ActionButton href="/services" variant="outline" showArrow>
          {t.viewAll}
        </ActionButton>
      </div>

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={3} columns={3} withMedia />}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 3).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </QueryBoundary>
    </Section>
  );
}
