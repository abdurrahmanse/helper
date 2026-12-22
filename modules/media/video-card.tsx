"use client";

import * as React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  Play,
} from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import type { VideoGuide } from "@/modules/media/types";
import { useLocale } from "@/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function VideoCard({ video }: { video: VideoGuide }) {
  const [open, setOpen] = React.useState(false);
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const isYoutube = video.platform === "youtube";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl cursor-pointer"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-[#07152B]">
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07152B]/85 via-[#07152B]/25 to-transparent" />

          {/* Platform Pill */}
          <span
            className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-md backdrop-blur-md ${
              isYoutube ? "bg-[#DC2626]/95" : "bg-[#1877F2]/95"
            }`}
          >
            {isYoutube ? (
              <YoutubeIcon className="h-3.5 w-3.5" />
            ) : (
              <FacebookIcon className="h-3.5 w-3.5" />
            )}
            {isYoutube ? "YouTube" : "Facebook"}
          </span>

          {/* Duration */}
          <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
            {video.duration}
          </span>

          {/* Center Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white/95 text-[#07152B] shadow-2xl transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        </div>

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

      <Dialog open={open} onOpenChange={setOpen}>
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
            <Button variant="outline" onClick={() => setOpen(false)}>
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
    </>
  );
}
