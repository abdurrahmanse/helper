"use client";

import { CheckCircle2, ListVideo, Sparkles } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";

export function VideoModalBreakdown({
  video,
  isBn,
}: {
  video: VideoGuide;
  isBn: boolean;
}) {
  return (
    <div className="grid gap-4 pt-2 sm:grid-cols-2">
      <div className="space-y-2.5 rounded-2xl bg-muted/50 p-4">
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

      <div className="space-y-2.5 rounded-2xl bg-secondary/45 p-4">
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
  );
}
