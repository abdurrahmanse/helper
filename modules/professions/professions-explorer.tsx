"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  HardHat,
  Layers,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { useProfessionsQuery } from "@/modules/professions/hooks";
import type { ProfessionSector } from "@/modules/professions/types";
import { ProfessionCard } from "@/modules/professions/profession-card";
import { CardGridSkeleton } from "@/components/skeletons";
import { QueryBoundary } from "@/components/shared";
import { useLocale } from "@/providers/locale-provider";
import { useProfessionsPageConfigQuery } from "@/modules/marketing/page-config-hooks";

type SectorFilter = "all" | ProfessionSector;

const sectorIconMap: Record<
  SectorFilter,
  { icon: typeof Layers; color: string }
> = {
  all: { icon: Layers, color: "text-foreground bg-muted" },
  healthcare: { icon: Stethoscope, color: "text-brand-teal bg-brand-teal/12" },
  engineering: { icon: HardHat, color: "text-accent bg-accent/12" },
  technology: { icon: Cpu, color: "text-primary bg-primary/12" },
  hospitality: { icon: UtensilsCrossed, color: "text-brand-gold bg-brand-gold/12" },
  trades: { icon: Wrench, color: "text-accent bg-accent/12" },
};

export function ProfessionsExplorer() {
  const [sector, setSector] = React.useState<SectorFilter>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: profConfig } = useProfessionsPageConfigQuery();
  const professionsPageData = profConfig.pageData;
  const {
    data: items = [],
    isPending,
    isError,
    refetch,
  } = useProfessionsQuery(sector);

  const isEditorialMode = sector === "all";

  return (
    <div className="space-y-10">
      {/* Visual Interactive Sector Switcher Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {professionsPageData.sectors.map((s) => {
          const key = s.value as SectorFilter;
          const meta = sectorIconMap[key];
          const Icon = meta.icon;
          const active = sector === key;

          return (
            <button
              key={s.value}
              type="button"
              onClick={() => setSector(key)}
              className={`group flex flex-col items-start gap-2.5 rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                active
                  ? "border-brand-teal bg-brand-teal/8 shadow-sm"
                  : "border-border bg-card hover:-translate-y-0.5 hover:border-brand-teal/40"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${meta.color}`}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-xs font-bold leading-snug text-foreground">
                {isBn ? s.labelBn : s.label}
              </span>
            </button>
          );
        })}
      </div>

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<CardGridSkeleton count={6} columns={3} withMedia />}
      >
        <div
          className={
            isEditorialMode
              ? "grid gap-5 md:grid-cols-2 lg:grid-cols-12"
              : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {items.map((item, idx) => {
            const isHeroPair = isEditorialMode && idx < 2;
            const spanClass = isEditorialMode
              ? isHeroPair
                ? "lg:col-span-6"
                : "lg:col-span-4"
              : "";

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={spanClass}
              >
                <ProfessionCard item={item} featured={isHeroPair} />
              </motion.div>
            );
          })}
        </div>
      </QueryBoundary>
    </div>
  );
}
