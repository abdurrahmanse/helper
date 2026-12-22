"use client";

import { CheckCircle2, ExternalLink } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{video.category}</Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {video.duration} • {video.viewsLabel}
            </span>
          </div>
          <DialogTitle className="pt-1 text-xl leading-snug">
            {video.title}
          </DialogTitle>
          <DialogDescription>{video.summary}</DialogDescription>
        </DialogHeader>

        {video.youtubeEmbedId && (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeEmbedId}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          <div className="rounded-2xl border border-border bg-muted/40 p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              {isBn ? "ভিডিও চ্যাপ্টারসমূহ" : "Video Chapters"}
            </p>
            <ul className="space-y-2 text-xs">
              {video.chapters.map((ch) => (
                <li key={ch.time} className="flex items-start gap-2">
                  <span className="font-mono font-semibold text-accent">
                    {ch.time}
                  </span>
                  <span className="text-foreground/90">{ch.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-secondary/40 p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              {isBn ? "মূল বিষয়সমূহ" : "Key Takeaways"}
            </p>
            <ul className="space-y-2 text-xs">
              {video.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="text-foreground/90">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {isBn ? "বন্ধ করুন" : "Close"}
          </Button>
          <Button asChild>
            <a
              href={video.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isBn
                ? isYoutube
                  ? "ইউটিউবে পুরো ভিডিও দেখুন"
                  : "ফেসবুকে পুরো ভিডিও দেখুন"
                : `Watch Full Video on ${isYoutube ? "YouTube" : "Facebook"}`}
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
