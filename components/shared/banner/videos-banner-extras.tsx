"use client";

import { TrendingUp } from "lucide-react";
import { ChannelLinkButton, StatusPill } from "@/components/atoms";
import { creatorChannels } from "@/data";

export function VideosBannerExtras({ isBn }: { isBn: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <ChannelLinkButton
        platform="youtube"
        href={creatorChannels.youtube.url}
        label={isBn ? "ইউটিউব চ্যানেল" : "YouTube Channel"}
        size="md"
      />
      <ChannelLinkButton
        platform="facebook"
        href={creatorChannels.facebook.url}
        label={isBn ? "ফেসবুক পেজ" : "Facebook Page"}
        size="md"
      />
      <StatusPill
        tone="muted"
        icon={<TrendingUp className="h-3.5 w-3.5 text-brand-teal" />}
        className="py-2"
      >
        {isBn ? "১৭০K+ ভিউ" : "170K+ Views"}
      </StatusPill>
    </div>
  );
}
