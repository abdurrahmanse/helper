"use client";

import * as React from "react";
import { useProfessionsQuery } from "@/modules/professions/hooks";
import type { ProfessionSector } from "@/modules/professions/types";
import { ProfessionCard } from "@/modules/professions/profession-card";
import { CardGridSkeleton } from "@/components/skeletons";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { useLocale } from "@/providers/locale-provider";
import { Button } from "@/components/ui/button";

const sectors: { value: "all" | ProfessionSector; label: string; labelBn: string }[] = [
  { value: "all", label: "All Professions", labelBn: "সব পেশা" },
  { value: "healthcare", label: "Doctors & Nurses", labelBn: "ডাক্তার ও নার্স" },
  { value: "engineering", label: "Engineering", labelBn: "ইঞ্জিনিয়ারিং" },
  { value: "technology", label: "IT & Software", labelBn: "আইটি ও সফটওয়্যার" },
  { value: "hospitality", label: "Hospitality", labelBn: "হসপিটালিটি" },
  { value: "trades", label: "Skilled Trades", labelBn: "দক্ষ কারিগরি পেশা" },
];

export function ProfessionsExplorer() {
  const [sector, setSector] = React.useState<"all" | ProfessionSector>("all");
  const { locale } = useLocale();
  const { data: items = [], isPending, isError, refetch } = useProfessionsQuery(sector);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {sectors.map((item) => (
          <Button
            key={item.value}
            size="sm"
            variant={sector === item.value ? "default" : "outline"}
            onClick={() => setSector(item.value)}
          >
            {locale === "bn" ? item.labelBn : item.label}
          </Button>
        ))}
      </div>

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ProfessionCard key={item.id} item={item} />
          ))}
        </div>
      </QueryBoundary>
    </div>
  );
}
