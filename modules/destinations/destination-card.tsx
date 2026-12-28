"use client";

import { MapPin, Timer } from "lucide-react";
import { BookmarkButton } from "@/components/atoms";
import { MediaPosterCard } from "@/components/cards";
import { APP_IMAGES, APP_ROUTES } from "@/constants";
import type { DestinationCardProps } from "@/modules/destinations/types";
import { useBookmarkDestinationMutation } from "@/modules/destinations/hooks";
import { useDestinationsPageConfigQuery } from "@/modules/marketing/page-config-hooks";
import { useAppPreferencesStore } from "@/stores";
import { useMounted } from "@/hooks";

export function DestinationCard({
  item,
  isBn,
  isHeroWide = false,
}: DestinationCardProps) {
  const mounted = useMounted();
  const bookmarkMutation = useBookmarkDestinationMutation();
  const savedIds = useAppPreferencesStore((s) => s.savedDestinationIds);
  const isSaved = mounted && savedIds.includes(item.id);
  const { data: destConfig } = useDestinationsPageConfigQuery();
  const { cardLabels } = destConfig.pageData;
  const destinationCorridorImages = destConfig.corridorImages;
  const title = isBn && item.countryBn ? item.countryBn : item.country;
  const subtitle =
    isBn && item.visaProgramBn ? item.visaProgramBn : item.visaProgram;

  return (
    <MediaPosterCard
      href={APP_ROUTES.contact}
      imageSrc={destinationCorridorImages[item.id] ?? APP_IMAGES.visualEuropeUk}
      imageAlt={`${item.country} career corridor`}
      imageSizes={
        isHeroWide
          ? "(max-width: 1024px) 100vw, 50vw"
          : "(max-width: 768px) 100vw, 25vw"
      }
      title={title}
      subtitle={subtitle}
      minHeightClassName={isHeroWide ? "min-h-88 sm:min-h-96" : "min-h-76"}
      overlayClassName="bg-black/50"
      topLeft={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur-md">
          <MapPin className="h-3 w-3 text-accent" />
          {item.region}
        </span>
      }
      topRight={
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
            {item.flagCode}
          </span>
          <BookmarkButton
            saved={isSaved}
            isPending={bookmarkMutation.isPending}
            label={isBn ? "দেশটি সেভ করুন" : "Save destination"}
            onToggle={() =>
              bookmarkMutation.mutate({ id: item.id, saved: !isSaved })
            }
          />
        </div>
      }
      bottomMeta={
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
            <Timer className="h-3 w-3 text-emerald-300" />~
            {item.processingWeeks}{" "}
            {isBn ? cardLabels.weeks.bn : cardLabels.weeks.en}
          </span>
          {item.topRoles[0] && (
            <span className="truncate rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
              {item.topRoles[0]}
            </span>
          )}
        </div>
      }
    />
  );
}
