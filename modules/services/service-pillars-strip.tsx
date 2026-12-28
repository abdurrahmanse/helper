"use client";

import { FileBadge2, FileText, Globe2, Stethoscope } from "lucide-react";
import { useServicesPageConfigQuery } from "@/modules/marketing/page-config-hooks";
import type { ServicePillarsStripProps } from "@/modules/services/types";

const pillarIcons = {
  cv: FileText,
  documents: FileBadge2,
  credentialing: Stethoscope,
  applications: Globe2,
} as const;

export function ServicePillarsStrip({
  activeCategory,
  onSelect,
  isBn,
}: ServicePillarsStripProps) {
  const { data: svcConfig } = useServicesPageConfigQuery();
  const serviceVisualPillars = svcConfig.visualPillars;

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {serviceVisualPillars.map((pillar) => {
        const PillarIcon = pillarIcons[pillar.id];
        const active = activeCategory === pillar.id;
        return (
          <button
            key={pillar.id}
            type="button"
            onClick={() => onSelect(active ? "all" : pillar.id)}
            className={`group flex items-center gap-3 rounded-2xl p-4 text-left transition-colors duration-200 cursor-pointer ${
              active
                ? "bg-secondary ring-1 ring-primary/35"
                : "bg-card hover:bg-muted/60"
            }`}
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${pillar.color}`}
            >
              <PillarIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {pillar.step}
              </span>
              <p className="truncate font-display text-sm font-bold text-foreground">
                {isBn ? pillar.labelBn : pillar.label}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
