"use client";

import Image from "next/image";
import { Play } from "lucide-react";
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
      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white">
        <Play className="h-3 w-3 fill-current" />
        {isBn ? "ফ্রি ভিডিও গাইড" : "Free Video Guides"}
      </span>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0D1117]">
          <Play className="ml-1 h-7 w-7 fill-current" />
        </span>
      </div>
    </div>
  );
}
