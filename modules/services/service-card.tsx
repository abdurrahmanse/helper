"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  FileBadge2,
  FileText,
  Globe2,
  Stethoscope,
} from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { usePrefetchServiceDetail } from "@/modules/services/hooks";
import { useLocale } from "@/providers/locale-provider";
import { servicesPageData } from "@/data";

const categoryMeta: Record<
  ServiceItem["category"],
  {
    icon: typeof FileText;
    label: string;
    labelBn: string;
    accentClass: string;
  }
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

  return (
    <Link
      href={`/services/${service.id}`}
      onMouseEnter={() => prefetchDetail(service.id)}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl"
    >
      {/* Full-bleed visual stage */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
        <Image
          src={service.image}
          alt={isBn && service.titleBn ? service.titleBn : service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent" />

        {/* Category glass pill */}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-md">
          <Icon className={`h-3.5 w-3.5 ${meta.accentClass}`} />
          {isBn ? meta.labelBn : meta.label}
        </span>

        {/* Optional highlight badge */}
        {service.highlight && (
          <span className="absolute right-3.5 top-3.5 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow-sm">
            {service.highlight}
          </span>
        )}

        {/* Floating open arrow */}
        <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
          <ArrowUpRight className="h-4.5 w-4.5" />
        </span>

        {/* Turnaround visual tag on bottom-left of image */}
        <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <Clock className="h-3 w-3 text-brand-gold" />
          {service.turnaround}
        </span>
      </div>

      {/* Minimal visual title footer */}
      <div className="flex flex-1 items-center justify-between gap-3 p-5">
        <h3 className="font-display text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
          {isBn && service.titleBn ? service.titleBn : service.title}
        </h3>
        <span className="shrink-0 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-foreground">
          {isBn ? servicesPageData.cardCta.bn : servicesPageData.cardCta.en}
        </span>
      </div>
    </Link>
  );
}
