"use client";

import * as React from "react";
import { Clock, Eye } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
import { useLocale } from "@/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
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
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl cursor-pointer"
      >
        <VideoThumbnailPreview video={video} />

        <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary" className="text-[11px]">
                {video.category}
              </Badge>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <Eye className="h-3 w-3" />
                {video.viewsLabel}
              </span>
            </div>
            <h3 className="font-display text-base font-bold leading-snug text-foreground group-hover:text-accent transition-colors">
              {video.title}
            </h3>
            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {video.summary}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {video.publishedLabel}
            </span>
            <span className="font-semibold text-primary">
              {isBn ? "বিস্তারিত দেখুন →" : "Watch Breakdown →"}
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
