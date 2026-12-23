"use client";

import * as React from "react";
import { Eye, Play } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
import { useLocale } from "@/providers/locale-provider";
import { VideoThumbnailPreview } from "@/modules/media/video-thumbnail-preview";
import { VideoDetailModal } from "@/modules/media/video-detail-modal";

export function VideoCard({ video }: { video: VideoGuide }) {
  const [open, setOpen] = React.useState(false);
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl cursor-pointer"
      >
        <VideoThumbnailPreview video={video} />

        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <h3 className="line-clamp-2 font-display text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
            {video.title}
          </h3>

          <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3 text-xs text-muted-foreground">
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

      <VideoDetailModal
        video={video}
        open={open}
        onOpenChange={setOpen}
        isBn={isBn}
      />
    </>
  );
}
