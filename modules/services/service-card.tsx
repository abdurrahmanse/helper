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
import { cn } from "@/lib/utils";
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

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  featured?: boolean;
  className?: string;
}

export function ServiceCard({
  service,
  index,
  featured = false,
  className,
}: ServiceCardProps) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const prefetchDetail = usePrefetchServiceDetail();
  const meta = categoryMeta[service.category];
  const Icon = meta.icon;
  const title = isBn && service.titleBn ? service.titleBn : service.title;
  const stepNumber =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link
      href={`/services/${service.id}`}
      onMouseEnter={() => prefetchDetail(service.id)}
      className={cn(
        "group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl",
        featured ? "min-h-88 sm:min-h-96" : "min-h-72 sm:min-h-80",
        className
      )}
    >
      {/* Full-bleed background visual */}
      <Image
        src={service.image}
        alt={title}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 58vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#090E17]/95 via-[#090E17]/45 to-[#090E17]/15 transition-opacity duration-300 group-hover:via-[#090E17]/35" />

      {/* Top visual metadata bar */}
      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-md">
          <Icon className={`h-3.5 w-3.5 ${meta.accentClass}`} />
          {isBn ? meta.labelBn : meta.label}
        </span>

        <div className="flex items-center gap-2">
          {service.highlight && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground shadow-sm">
              {service.highlight}
            </span>
          )}
          {stepNumber && (
            <span className="rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] font-bold text-white/90 backdrop-blur-md">
              {stepNumber}
            </span>
          )}
        </div>
      </div>

      {/* Bottom full-bleed editorial overlay */}
      <div className="relative z-10 flex flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <h3
              className={cn(
                "font-display font-bold leading-snug text-white transition-colors group-hover:text-amber-200",
                featured ? "text-xl sm:text-2xl" : "text-lg"
              )}
            >
              {title}
            </h3>

            {/* Compact visual micro-chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                <Clock className="h-3 w-3 text-amber-300" />
                {service.turnaround}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
                {isBn
                  ? servicesPageData.cardCta.bn
                  : servicesPageData.cardCta.en}
              </span>
            </div>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D1117] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
