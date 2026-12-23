"use client";

import { Clock, FileBadge2, FileText, Globe2, Stethoscope } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { usePrefetchServiceDetail } from "@/modules/services/hooks";
import { useLocale } from "@/providers/locale-provider";
import { VisualShowcaseCard } from "@/components/shared";
import { servicesPageData } from "@/data";

const categoryMeta: Record<
  ServiceItem["category"],
  { icon: typeof FileText; label: string; labelBn: string; accentClass: string }
> = {
  cv: {
    icon: FileText,
    label: "CV & Profile",
    labelBn: "সিভি ও প্রোফাইল",
    accentClass: "text-brand-teal",
  },
  documents: {
    icon: FileBadge2,
    label: "Documents",
    labelBn: "পাসপোর্ট ও সত্যায়ন",
    accentClass: "text-accent",
  },
  credentialing: {
    icon: Stethoscope,
    label: "Licensing",
    labelBn: "লাইসেন্সিং",
    accentClass: "text-brand-gold",
  },
  applications: {
    icon: Globe2,
    label: "Direct Apply",
    labelBn: "সরাসরি আবেদন",
    accentClass: "text-primary",
  },
};

export function ServiceCard({ service }: { service: ServiceItem }) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const prefetchDetail = usePrefetchServiceDetail();
  const meta = categoryMeta[service.category];
  const Icon = meta.icon;
  const title = isBn && service.titleBn ? service.titleBn : service.title;

  return (
    <VisualShowcaseCard
      href={`/services/${service.id}`}
      imageSrc={service.image}
      imageAlt={title}
      onMouseEnter={() => prefetchDetail(service.id)}
      topLeft={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-md">
          <Icon className={`h-3.5 w-3.5 ${meta.accentClass}`} />
          {isBn ? meta.labelBn : meta.label}
        </span>
      }
      topRight={
        service.highlight ? (
          <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow-sm">
            {service.highlight}
          </span>
        ) : undefined
      }
      bottomLeft={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <Clock className="h-3 w-3 text-brand-gold" />
          {service.turnaround}
        </span>
      }
    >
      <div className="flex flex-1 items-center justify-between gap-3 p-5">
        <h3 className="font-display text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
          {title}
        </h3>
        <span className="shrink-0 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-foreground">
          {isBn ? servicesPageData.cardCta.bn : servicesPageData.cardCta.en}
        </span>
      </div>
    </VisualShowcaseCard>
  );
}
