"use client";

import { useVideosQuery } from "@/modules/media/hooks";
import { VideoCard } from "@/modules/media/video-card";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import {
  ActionButton,
  QueryBoundary,
  Section,
  SectionHeader,
} from "@/components/shared";
import { VideoGridSkeleton } from "@/components/skeletons";

export function VideoShowcaseSection() {
  const { locale } = useLocale();
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.videos;
  const { data: videos = [], isPending, isError, refetch } = useVideosQuery("all");

  return (
    <Section id="videos" tone="muted" containerClassName="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
        <ActionButton href="/videos" variant="outline" showArrow>
          {t.allVideos}
        </ActionButton>
      </div>

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<VideoGridSkeleton count={3} />}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.slice(0, 3).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </QueryBoundary>
    </Section>
  );
}
