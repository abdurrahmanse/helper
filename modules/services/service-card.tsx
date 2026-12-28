"use client";

import {
  Clock,
  FileBadge2,
  FileText,
  Globe2,
  Stethoscope,
} from "lucide-react";
import { BookmarkButton } from "@/components/atoms";
import { MediaPosterCard } from "@/components/cards";
import { APP_ROUTES } from "@/constants";
import type { ServiceCardProps, ServiceItem } from "@/modules/services/types";
import {
  useBookmarkServiceMutation,
  usePrefetchServiceDetail,
} from "@/modules/services/hooks";
import { useLocale } from "@/providers/locale-provider";
import { useServicesPageConfigQuery } from "@/modules/marketing/page-config-hooks";
import { useAppPreferencesStore } from "@/stores";
import { useMounted } from "@/hooks";

const categoryIcons: Record<ServiceItem["category"], typeof FileText> = {
  cv: FileText,
  documents: FileBadge2,
  credentialing: Stethoscope,
  applications: Globe2,
};

export function ServiceCard({
  service,
  index,
  featured = false,
  className,
}: ServiceCardProps) {
  const { isBn, pick } = useLocale();
  const mounted = useMounted();
  const prefetchDetail = usePrefetchServiceDetail();
  const bookmarkMutation = useBookmarkServiceMutation();
  const savedIds = useAppPreferencesStore((s) => s.savedServiceIds);
  const isSaved = mounted && savedIds.includes(service.id);
  const { data: svcConfig } = useServicesPageConfigQuery();
  const servicesPageData = svcConfig.pageData;
  const meta = svcConfig.categoryLabels[service.category];
  const Icon = categoryIcons[service.category];
  const title = isBn && service.titleBn ? service.titleBn : service.title;
  const stepNumber =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <MediaPosterCard
      href={APP_ROUTES.serviceDetail(service.id)}
      onMouseEnter={() => prefetchDetail(service.id)}
      imageSrc={service.image}
      imageAlt={title}
      imageSizes={
        featured
          ? "(max-width: 1024px) 100vw, 58vw"
          : "(max-width: 768px) 100vw, 33vw"
      }
      title={title}
      minHeightClassName={featured ? "min-h-88 sm:min-h-96" : "min-h-72 sm:min-h-80"}
      overlayClassName="bg-black/48"
      className={className}
      topLeft={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur-md">
          <Icon className={`h-3.5 w-3.5 ${meta.accentClass}`} />
          {isBn ? meta.labelBn : meta.label}
        </span>
      }
      topRight={
        <div className="flex items-center gap-2">
          {service.highlight && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
              {service.highlight}
            </span>
          )}
          {stepNumber && (
            <span className="rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] font-bold text-white/90 backdrop-blur-md">
              {stepNumber}
            </span>
          )}
          <BookmarkButton
            saved={isSaved}
            isPending={bookmarkMutation.isPending}
            label={isBn ? "সার্ভিস সেভ করুন" : "Save service"}
            onToggle={() =>
              bookmarkMutation.mutate({ slug: service.id, saved: !isSaved })
            }
          />
        </div>
      }
      bottomMeta={
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
            <Clock className="h-3 w-3 text-amber-300" />
            {service.turnaround}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
            {pick(servicesPageData.cardCta)}
          </span>
        </div>
      }
    />
  );
}
