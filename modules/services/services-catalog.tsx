"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { FileBadge2, FileText, Globe2, Stethoscope } from "lucide-react";
import { useServicesQuery } from "@/modules/services/hooks";
import type { ServiceItem } from "@/modules/services/types";
import { ServiceCard } from "@/modules/services/service-card";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { CardGridSkeleton } from "@/components/skeletons";
import { useLocale } from "@/providers/locale-provider";
import { servicesPageData } from "@/data";

type ServiceCategoryFilter = "all" | ServiceItem["category"];

const visualPillars = [
  {
    id: "cv" as const,
    step: "01",
    icon: FileText,
    label: "International CV",
    labelBn: "ইন্টারন্যাশনাল সিভি",
    color: "text-brand-teal bg-brand-teal/10 border-brand-teal/25",
  },
  {
    id: "documents" as const,
    step: "02",
    icon: FileBadge2,
    label: "Passport & Attestation",
    labelBn: "পাসপোর্ট ও সত্যায়ন",
    color: "text-accent bg-accent/10 border-accent/25",
  },
  {
    id: "credentialing" as const,
    step: "03",
    icon: Stethoscope,
    label: "Medical & Licensing",
    labelBn: "লাইসেন্সিং ও ভেরিফিকেশন",
    color: "text-brand-gold bg-brand-gold/10 border-brand-gold/25",
  },
  {
    id: "applications" as const,
    step: "04",
    icon: Globe2,
    label: "Direct Apply & Visa",
    labelBn: "সরাসরি আবেদন ও ভিসা",
    color: "text-primary bg-primary/10 border-primary/25",
  },
];

const bentoSpanClasses = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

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

  const isBentoMode = category === "all";

  return (
    <div className="space-y-10">
      {/* Interactive 4-Step Visual Service Pillar Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {visualPillars.map((pillar) => {
          const PillarIcon = pillar.icon;
          const active = category === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() =>
                setCategory(active ? "all" : pillar.id)
              }
              className={`group flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                active
                  ? "border-accent bg-accent/8 shadow-sm"
                  : "border-border bg-card hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pillar.color}`}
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
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className={
                isBentoMode
                  ? bentoSpanClasses[idx % bentoSpanClasses.length]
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
