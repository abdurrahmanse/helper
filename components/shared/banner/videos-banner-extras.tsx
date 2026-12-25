"use client";

import { TrendingUp } from "lucide-react";
import { creatorChannels } from "@/data";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";

export function VideosBannerExtras({ isBn }: { isBn: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <a
        href={creatorChannels.youtube.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
      >
        <YoutubeIcon className="h-4 w-4" />
        {isBn ? "ইউটিউব চ্যানেল" : "YouTube Channel"}
      </a>
      <a
        href={creatorChannels.facebook.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
      >
        <FacebookIcon className="h-4 w-4" />
        {isBn ? "ফেসবুক পেজ" : "Facebook Page"}
      </a>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3.5 py-2 text-xs font-bold text-foreground">
        <TrendingUp className="h-3.5 w-3.5 text-brand-teal" />
        {isBn ? "১৭০K+ ভিউ" : "170K+ Views"}
      </span>
    </div>
  );
}
