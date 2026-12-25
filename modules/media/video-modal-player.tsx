"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { VideoGuide } from "@/modules/media/types";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";

export function VideoModalPlayer({ video }: { video: VideoGuide }) {
  const isYoutube = video.platform === "youtube";

  if (video.youtubeEmbedId) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeEmbedId}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <a
      href={video.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-[#0D1117]"
    >
      <Image
        src={video.thumbnail}
        alt={video.title}
        fill
        sizes="(max-width: 768px) 100vw, 640px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/45" />
      <span
        className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white ${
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
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0D1117] transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
      </div>
    </a>
  );
}
