"use client";

import * as React from "react";
import { useVideosQuery } from "@/modules/media/hooks";
import type { VideoPlatform } from "@/modules/media/types";
import { VideoCard } from "@/modules/media/video-card";
import { ChannelBanners } from "@/modules/media/channel-banners";
import { FeaturedVideoStage } from "@/modules/media/featured-video-stage";
import { VideoGridSkeleton } from "@/components/skeletons";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { useLocale } from "@/providers/locale-provider";
import { useVideosPageConfigQuery } from "@/modules/marketing/page-config-hooks";

type PlatformFilter = "all" | VideoPlatform;

export function VideoHubExplorer() {
  const [platform, setPlatform] = React.useState<PlatformFilter>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: vidConfig } = useVideosPageConfigQuery();
  const videosPageData = vidConfig.pageData;
  const {
    data: videos = [],
    isPending,
    isError,
    refetch,
  } = useVideosQuery(platform);

  const options = React.useMemo(
    () =>
      videosPageData.filters.map((f) => ({
        value: f.value as PlatformFilter,
        label: isBn ? f.labelBn : f.label,
      })),
    [videosPageData.filters, isBn]
  );

  const featuredVideo = videos[0];
  const remainingVideos = videos.length > 1 ? videos.slice(1) : videos;

  return (
    <div className="space-y-10">
      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<VideoGridSkeleton count={4} />}
      >
        <div className="space-y-10">
          {featuredVideo && (
            <FeaturedVideoStage video={featuredVideo} isBn={isBn} />
          )}

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <FilterPills
              options={options}
              value={platform}
              onChange={setPlatform}
            />
            <div className="w-full lg:w-auto lg:min-w-88">
              <ChannelBanners isBn={isBn} />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remainingVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </QueryBoundary>
    </div>
  );
}
