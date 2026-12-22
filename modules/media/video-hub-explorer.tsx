"use client";

import * as React from "react";
import { useVideosQuery } from "@/modules/media/hooks";
import type { VideoPlatform } from "@/modules/media/types";
import { VideoCard } from "@/modules/media/video-card";
import { ChannelBanners } from "@/modules/media/channel-banners";
import { VideoGridSkeleton } from "@/components/skeletons";
import { FilterPills, QueryBoundary } from "@/components/shared";
import { useLocale } from "@/providers/locale-provider";

export function VideoHubExplorer() {
  const [platform, setPlatform] = React.useState<"all" | VideoPlatform>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const {
    data: videos = [],
    isPending,
    isError,
    refetch,
  } = useVideosQuery(platform);

  const options = React.useMemo(
    () => [
      { value: "all" as const, label: isBn ? "সব ভিডিও" : "All Videos" },
      { value: "youtube" as const, label: isBn ? "ইউটিউব গাইড" : "YouTube Guides" },
      {
        value: "facebook" as const,
        label: isBn ? "ফেসবুক রিলস ও ভিডিও" : "Facebook Reels & Videos",
      },
    ],
    [isBn]
  );

  return (
    <div className="space-y-10">
      <ChannelBanners isBn={isBn} />
      <FilterPills options={options} value={platform} onChange={setPlatform} />

      <QueryBoundary
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        fallback={<VideoGridSkeleton count={4} />}
      >
        <div className="grid gap-6 md:grid-cols-2">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </QueryBoundary>
    </div>
  );
}
