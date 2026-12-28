"use client";

import {
  Award,
  CalendarClock,
  Cpu,
  Globe2,
  HardHat,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { BookmarkButton } from "@/components/atoms";
import { MediaPosterCard } from "@/components/cards";
import { APP_ROUTES } from "@/constants";
import type {
  ProfessionCardProps,
  ProfessionPathway,
} from "@/modules/professions/types";
import { useBookmarkProfessionMutation } from "@/modules/professions/hooks";
import { useLocale } from "@/providers/locale-provider";
import { useProfessionsPageConfigQuery } from "@/modules/marketing/page-config-hooks";
import { useAppPreferencesStore } from "@/stores";
import { useMounted } from "@/hooks";

const sectorIcons: Record<ProfessionPathway["sector"], typeof Stethoscope> = {
  healthcare: Stethoscope,
  engineering: HardHat,
  technology: Cpu,
  hospitality: UtensilsCrossed,
  trades: Wrench,
};

export function ProfessionCard({ item, featured = false }: ProfessionCardProps) {
  const { isBn, pick } = useLocale();
  const mounted = useMounted();
  const bookmarkMutation = useBookmarkProfessionMutation();
  const savedIds = useAppPreferencesStore((s) => s.savedProfessionIds);
  const isSaved = mounted && savedIds.includes(item.id);
  const { data: profConfig } = useProfessionsPageConfigQuery();
  const visual = profConfig.sectorMedia[item.sector];
  const SectorIcon = sectorIcons[item.sector];
  const demandLabel = profConfig.pageData.labels.demand[item.demandLevel];
  const primaryLicense = item.keyExamsOrLicenses[0];
  const title = isBn && item.titleBn ? item.titleBn : item.title;

  return (
    <MediaPosterCard
      href={APP_ROUTES.contact}
      imageSrc={visual.image}
      imageAlt={title}
      imageSizes={
        featured
          ? "(max-width: 1024px) 100vw, 50vw"
          : "(max-width: 768px) 100vw, 33vw"
      }
      title={title}
      minHeightClassName={featured ? "min-h-96" : "min-h-84"}
      overlayClassName="bg-black/52"
      topLeft={
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${visual.badgeBg}`}
        >
          <SectorIcon className="h-3.5 w-3.5" />
          {item.sector.toUpperCase()}
        </span>
      }
      topRight={
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
            <CalendarClock className="h-3 w-3 text-amber-300" />~
            {item.typicalTimelineMonths} {isBn ? "মাস" : "mos"}
          </span>
          <BookmarkButton
            saved={isSaved}
            isPending={bookmarkMutation.isPending}
            label={isBn ? "পেশাটি সেভ করুন" : "Save profession"}
            onToggle={() =>
              bookmarkMutation.mutate({ id: item.id, saved: !isSaved })
            }
          />
        </div>
      }
      bottomMeta={
        <div className="flex flex-wrap items-center gap-1.5">
          {primaryLicense && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <Award className={`h-3 w-3 ${visual.accent}`} />
              {primaryLicense}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
            <Globe2 className="h-3 w-3 text-emerald-300" />
            {pick(demandLabel)}
          </span>
        </div>
      }
    />
  );
}
