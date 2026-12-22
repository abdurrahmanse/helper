"use client";

import * as React from "react";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { creatorChannels } from "@/modules/media/data";
import { useVideosQuery } from "@/modules/media/hooks";
import type { VideoPlatform } from "@/modules/media/types";
import { VideoCard } from "@/modules/media/video-card";
import { VideoGridSkeleton } from "@/components/skeletons";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { useLocale } from "@/providers/locale-provider";
import { Button } from "@/components/ui/button";

export function VideoHubExplorer() {
  const [platform, setPlatform] = React.useState<"all" | VideoPlatform>("all");
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: videos = [], isPending, isError, refetch } = useVideosQuery(platform);

  return (
    <div className="space-y-10">
      <div className="grid gap-4 md:grid-cols-2">
        <a
          href={creatorChannels.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[#DC2626]/50"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DC2626]/10 text-[#DC2626]">
              <YoutubeIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">
                {creatorChannels.youtube.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {creatorChannels.youtube.focus}
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block font-mono text-xs font-semibold text-[#DC2626]">
            {isBn ? "সাবস্ক্রাইব →" : "Subscribe →"}
          </span>
        </a>

        <a
          href={creatorChannels.facebook.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[#1877F2]/50"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1877F2]/10 text-[#1877F2]">
              <FacebookIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">
                {creatorChannels.facebook.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {creatorChannels.facebook.focus}
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block font-mono text-xs font-semibold text-[#1877F2]">
            {isBn ? "ফলো করুন →" : "Follow →"}
          </span>
        </a>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={platform === "all" ? "default" : "outline"}
          onClick={() => setPlatform("all")}
        >
          {isBn ? "সব ভিডিও" : "All Videos"}
        </Button>
        <Button
          size="sm"
          variant={platform === "youtube" ? "default" : "outline"}
          onClick={() => setPlatform("youtube")}
        >
          {isBn ? "ইউটিউব গাইড" : "YouTube Guides"}
        </Button>
        <Button
          size="sm"
          variant={platform === "facebook" ? "default" : "outline"}
          onClick={() => setPlatform("facebook")}
        >
          {isBn ? "ফেসবুক রিলস ও ভিডিও" : "Facebook Reels & Videos"}
        </Button>
      </div>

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
