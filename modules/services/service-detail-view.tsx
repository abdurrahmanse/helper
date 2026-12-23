"use client";

import type { ServiceItem } from "@/modules/services/types";
import { useServicesQuery } from "@/modules/services/hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { Separator } from "@/components/ui/separator";
import { ServiceDetailHeader } from "@/modules/services/service-detail-header";
import { ServiceStepsList } from "@/modules/services/service-steps-list";
import { ServiceOverviewCard } from "@/modules/services/service-overview-card";
import { RelatedServicesStrip } from "@/modules/services/related-services-strip";

export function ServiceDetailView({ service }: { service: ServiceItem }) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: allServices = [] } = useServicesQuery();
  const related = allServices.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="py-12 sm:py-16">
      <Container className="max-w-5xl space-y-12">
        <ServiceDetailHeader service={service} isBn={isBn} />
        <Separator />
        <div className="grid gap-8 lg:grid-cols-12">
          <ServiceStepsList service={service} isBn={isBn} />
          <ServiceOverviewCard service={service} isBn={isBn} />
        </div>
        <Separator />
        <RelatedServicesStrip items={related} isBn={isBn} />
      </Container>
    </div>
  );
}
