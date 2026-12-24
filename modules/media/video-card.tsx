"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Eye, Play } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
import { useLocale } from "@/providers/locale-provider";
import { VideoThumbnailPreview } from "@/modules/media/video-thumbnail-preview";

const VideoDetailModal = dynamic(
  () =>
    import("@/modules/media/video-detail-modal").then(
      (mod) => mod.VideoDetailModal
    ),
  { ssr: false }
);

export function VideoCard({ video }: { video: VideoGuide }) {
  const [open, setOpen] = React.useState(false);
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card text-left transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
      >
        <VideoThumbnailPreview video={video} />

        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <h3 className="type-card line-clamp-2 text-foreground transition-colors group-hover:text-accent">
            {video.title}
          </h3>

          <div className="flex items-center justify-between gap-2 pt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                {video.category}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px]">
                <Eye className="h-3 w-3" />
                {video.viewsLabel}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 font-semibold text-accent">
              <Play className="h-3 w-3 fill-current" />
              {isBn ? "দেখুন" : "Play"}
            </span>
          </div>
        </div>
      </button>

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
