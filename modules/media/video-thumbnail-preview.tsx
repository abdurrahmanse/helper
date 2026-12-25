"use client";

import Image from "next/image";
import { PlatformBadge, PlayButtonBadge } from "@/components/atoms";
import type { VideoGuide } from "@/modules/media/types";

export function VideoThumbnailPreview({ video }: { video: VideoGuide }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#07152B]">
      <Image
        src={video.thumbnail}
        alt={video.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/35" />

      <PlatformBadge
        platform={video.platform}
        className="absolute left-3.5 top-3.5"
      />

      <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
        {video.duration}
      </span>

      <div className="absolute inset-0 flex items-center justify-center">
        <PlayButtonBadge />
      </div>
    </div>
  );
}
