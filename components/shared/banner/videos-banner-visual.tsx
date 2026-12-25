"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { PlayButtonBadge, StatusPill } from "@/components/atoms";
import { APP_IMAGES } from "@/constants";

export function VideosBannerVisual({ isBn }: { isBn: boolean }) {
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]">
      <Image
        src={APP_IMAGES.countryGulfCanada}
        alt="HELPER YouTube and Facebook video studio"
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 48vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <StatusPill
        tone="youtube"
        size="xs"
        icon={<Play className="h-3 w-3 fill-current" />}
        className="absolute left-4 top-4"
      >
        {isBn ? "ফ্রি ভিডিও গাইড" : "Free Video Guides"}
      </StatusPill>
      <div className="absolute inset-0 flex items-center justify-center">
        <PlayButtonBadge size="lg" />
      </div>
    </div>
  );
}
