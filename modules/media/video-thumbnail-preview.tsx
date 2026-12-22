"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import type { VideoGuide } from "@/modules/media/types";

export function VideoThumbnailPreview({ video }: { video: VideoGuide }) {
  const isYoutube = video.platform === "youtube";

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#07152B]">
      <Image
        src={video.thumbnail}
        alt={video.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#07152B]/85 via-[#07152B]/25 to-transparent" />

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

      <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
        {video.duration}
      </span>

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white/95 text-[#07152B] shadow-2xl transition-transform duration-300 group-hover:scale-110">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </div>
    </div>
  );
}
