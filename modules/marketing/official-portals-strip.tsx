"use client";

import { Building2, ExternalLink, ShieldCheck } from "lucide-react";
import { getCopy } from "@/data/i18n";
import { usePortalsQuery } from "@/modules/marketing/hooks";
import { useLocale } from "@/providers/locale-provider";
import {
  IconBox,
  QueryBoundary,
  Section,
  SectionHeader,
} from "@/components/shared";
import { PortalsSkeleton } from "@/components/skeletons";
import { Badge } from "@/components/ui/badge";

export function OfficialPortalsStrip() {
  const { locale } = useLocale();
  const t = getCopy(locale).portals;
  const { data: portals = [], isPending, isError, refetch } = usePortalsQuery();

  return (
    <Section tone="card" spacing="md" containerClassName="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
          <ShieldCheck className="h-3.5 w-3.5" />
          {t.badge}
        </span>
      </div>

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<PortalsSkeleton />}
      >
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {portals.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <IconBox variant="secondary" size="sm">
                  <Building2 className="h-4 w-4" />
                </IconBox>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                      {portal.name}
                    </h3>
                    <Badge variant="outline" className="text-[10px]">
                      {locale === "bn" ? portal.regionBn : portal.region}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {locale === "bn" ? portal.roleBn : portal.role}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
            </a>
          ))}
        </div>
      </QueryBoundary>
    </Section>
  );
}
