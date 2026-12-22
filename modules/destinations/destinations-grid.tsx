"use client";

import { FileCheck2, Languages, Timer } from "lucide-react";
import { useDestinationsQuery } from "@/modules/destinations/hooks";
import { useLocale } from "@/providers/locale-provider";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { CardGridSkeleton } from "@/components/skeletons";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VisualFrame } from "@/components/shared/visual-frame";
import { formatCurrencyUSD } from "@/lib/formatters";

const corridorImages: Record<string, string> = {
  uk: "/images/country-uk-europe.jpg",
  germany: "/images/visual-europe-uk.svg",
  uae: "/images/country-gulf-canada.jpg",
  saudi: "/images/visual-gulf-canada.svg",
  canada: "/images/country-gulf-canada.jpg",
  japan: "/images/visual-engineering-tech.svg",
};

export function DestinationsGrid() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: items = [], isPending, isError, refetch } = useDestinationsQuery();

  return (
    <QueryBoundary
      isLoading={isPending}
      isError={isError}
      onRetry={() => refetch()}
      fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
        <Card
          key={item.id}
          className="flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
        >
          <VisualFrame
            src={corridorImages[item.id] ?? "/images/visual-europe-uk.svg"}
            alt={`${item.country} career corridor`}
            badge={item.region}
            aspect="video"
            className="rounded-none border-0 shadow-none"
          />
          <CardHeader className="space-y-1.5 pt-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">
                {isBn && item.countryBn ? item.countryBn : item.country}
              </CardTitle>
              <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs font-semibold">
                {item.flagCode}
              </span>
            </div>
            <CardDescription>
              {isBn && item.visaProgramBn ? item.visaProgramBn : item.visaProgram}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-secondary/50 px-3 py-2">
              <span className="text-xs text-muted-foreground">
                {isBn ? "গড় মাসিক আয়" : "Avg. Monthly"}
              </span>
              <span className="font-mono font-semibold text-primary">
                {formatCurrencyUSD(item.avgMonthlySalaryUSD)}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-muted-foreground">
              <p className="flex items-start gap-2">
                <Timer className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>
                  {isBn
                    ? `আনুমানিক প্রসেসিং: ~${item.processingWeeks} সপ্তাহ`
                    : `Est. Processing: ~${item.processingWeeks} weeks`}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Languages className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{item.languageRequirement}</span>
              </p>
              <p className="flex items-start gap-2">
                <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>{item.attestationNote}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.topRoles.map((role) => (
                <Badge key={role} variant="outline" className="font-normal text-[11px]">
                  {role}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      </div>
    </QueryBoundary>
  );
}
