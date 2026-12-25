"use client";

import { Clock, ExternalLink, Eye } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
import { VideoModalPlayer } from "@/modules/media/video-modal-player";
import { VideoModalBreakdown } from "@/modules/media/video-modal-breakdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface VideoDetailModalProps {
  video: VideoGuide;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isBn: boolean;
}

export function VideoDetailModal({
  video,
  open,
  onOpenChange,
  isBn,
}: VideoDetailModalProps) {
  const isYoutube = video.platform === "youtube";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{video.category}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <Clock className="h-3 w-3 text-accent" />
              {video.duration}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
              <Eye className="h-3 w-3 text-brand-teal" />
              {video.viewsLabel}
            </span>
          </div>
          <DialogTitle className="pt-1 text-xl leading-snug">
            {video.title}
          </DialogTitle>
          <DialogDescription>{video.summary}</DialogDescription>
        </DialogHeader>

        <VideoModalPlayer video={video} />
        <VideoModalBreakdown video={video} isBn={isBn} />

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {isBn ? "বন্ধ করুন" : "Close"}
          </Button>
          <Button asChild variant="accent">
            <a
              href={video.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isBn
                ? isYoutube
                  ? "ইউটিউবে পুরো ভিডিও দেখুন"
                  : "ফেসবুকে পুরো ভিডিও দেখুন"
                : `Watch on ${isYoutube ? "YouTube" : "Facebook"}`}
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
