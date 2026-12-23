"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  ListVideo,
  Play,
  Sparkles,
} from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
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
      <DialogContent
        data-lenis-prevent
        className="max-h-[90vh] max-w-2xl overflow-y-auto"
      >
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

        {video.youtubeEmbedId ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeEmbedId}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        ) : (
          <a
            href={video.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-border bg-[#0D1117]"
          >
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
            <span
              className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-md ${
                isYoutube ? "bg-[#DC2626]" : "bg-[#1877F2]"
              }`}
            >
              {isYoutube ? (
                <YoutubeIcon className="h-3.5 w-3.5" />
              ) : (
                <FacebookIcon className="h-3.5 w-3.5" />
              )}
              {isYoutube ? "YouTube" : "Facebook"}
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#0D1117] shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
            </div>
          </a>
        )}

        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          <div className="space-y-2.5 rounded-2xl border border-border bg-muted/40 p-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <ListVideo className="h-3.5 w-3.5 text-accent" />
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

          <div className="space-y-2.5 rounded-2xl border border-border bg-secondary/40 p-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
              {isBn ? "মূল বিষয়সমূহ" : "Key Takeaways"}
            </p>
            <ul className="space-y-2 text-xs">
              {video.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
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
