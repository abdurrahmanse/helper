"use client";

import { FileBadge2, FileText, Globe2, Stethoscope } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";

type ServiceCategoryFilter = "all" | ServiceItem["category"];

const visualPillars = [
  {
    id: "cv" as const,
    step: "01",
    icon: FileText,
    label: "International CV",
    labelBn: "ইন্টারন্যাশনাল সিভি",
    color: "text-brand-teal bg-brand-teal/10",
  },
  {
    id: "documents" as const,
    step: "02",
    icon: FileBadge2,
    label: "Passport & Attestation",
    labelBn: "পাসপোর্ট ও সত্যায়ন",
    color: "text-accent bg-accent/10",
  },
  {
    id: "credentialing" as const,
    step: "03",
    icon: Stethoscope,
    label: "Medical & Licensing",
    labelBn: "লাইসেন্সিং ও ভেরিফিকেশন",
    color: "text-brand-gold bg-brand-gold/10",
  },
  {
    id: "applications" as const,
    step: "04",
    icon: Globe2,
    label: "Direct Apply & Visa",
    labelBn: "সরাসরি আবেদন ও ভিসা",
    color: "text-primary bg-primary/10",
  },
];

interface ServicePillarsStripProps {
  activeCategory: ServiceCategoryFilter;
  onSelect: (category: ServiceCategoryFilter) => void;
  isBn: boolean;
}

export function ServicePillarsStrip({
  activeCategory,
  onSelect,
  isBn,
}: ServicePillarsStripProps) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {visualPillars.map((pillar) => {
        const PillarIcon = pillar.icon;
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
