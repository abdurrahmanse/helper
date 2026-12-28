"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Clock, Eye, Play, Sparkles } from "lucide-react";
import {
  BookmarkButton,
  PlatformBadge,
  PlayButtonBadge,
  StatusPill,
} from "@/components/atoms";
import type { VideoGuide } from "@/modules/media/types";
import {
  useBookmarkVideoMutation,
  useTrackVideoViewMutation,
} from "@/modules/media/hooks";
import { useVideosPageConfigQuery } from "@/modules/marketing/page-config-hooks";
import { useAppPreferencesStore } from "@/stores";
import { useMounted } from "@/hooks";

const VideoDetailModal = dynamic(
  () =>
    import("@/modules/media/video-detail-modal").then(
      (mod) => mod.VideoDetailModal
    ),
  { ssr: false }
);

export function FeaturedVideoStage({
  video,
  isBn,
}: {
  video: VideoGuide;
  isBn: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const mounted = useMounted();
  const trackView = useTrackVideoViewMutation();
  const bookmarkVideo = useBookmarkVideoMutation();
  const savedVideoIds = useAppPreferencesStore((s) => s.savedVideoIds);
  const isSaved = mounted && savedVideoIds.includes(video.id);
  const { data: vidConfig } = useVideosPageConfigQuery();
  const videosPageData = vidConfig.pageData;

  const handleOpen = () => {
    setOpen(true);
    trackView.mutate({ id: video.id, platform: video.platform });
  };

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpen();
          }
        }}
        className="group relative block w-full overflow-hidden rounded-3xl bg-[#0D1117] text-left transition-transform duration-300 hover:-translate-y-0.5 cursor-pointer"
      >
        <div className="relative min-h-72 w-full sm:aspect-16/9 lg:aspect-21/9">
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            preload
            sizes="100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/48" />

          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 sm:inset-x-6 sm:top-6">
            <StatusPill
              tone="accent"
              size="xs"
              icon={<Sparkles className="h-3.5 w-3.5" />}
              className="bg-accent text-accent-foreground"
            >
              {isBn
                ? videosPageData.featuredBadge.bn
                : videosPageData.featuredBadge.en}
            </StatusPill>

            <div className="flex items-center gap-2">
              <PlatformBadge platform={video.platform} />
              <BookmarkButton
                saved={isSaved}
                isPending={bookmarkVideo.isPending}
                label={isBn ? "ভিডিও সেভ করুন" : "Save video"}
                onToggle={() =>
                  bookmarkVideo.mutate({ id: video.id, saved: !isSaved })
                }
              />
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <PlayButtonBadge size="lg" />
          </div>

          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3 sm:inset-x-6 sm:bottom-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-white/80">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-md">
                  {video.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {video.viewsLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock className="h-3.5 w-3.5" />
                  {video.duration}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold leading-snug text-white sm:text-2xl">
                {video.title}
              </h2>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#0D1117] transition-colors group-hover:bg-accent group-hover:text-white">
              <Play className="h-3.5 w-3.5 fill-current" />
              {isBn ? videosPageData.watchNow.bn : videosPageData.watchNow.en}
            </span>
          </div>
        </div>
      </div>

      {open && (
        <VideoDetailModal
          video={video}
          open={open}
          onOpenChange={setOpen}
          isBn={isBn}
        />
      )}
    </>
  );
}
