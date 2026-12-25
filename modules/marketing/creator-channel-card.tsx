"use client";

import Image from "next/image";
import {
  ArrowCircleBadge,
  PlayButtonBadge,
  StatusPill,
} from "@/components/atoms";
import { FacebookIcon, YoutubeIcon } from "@/components/shared";

export function CreatorChannelCard({
  href,
  imageSrc,
  title,
  tag,
  platform,
}: {
  href: string;
  imageSrc: string;
  title: string;
  tag: string;
  platform: "youtube" | "facebook";
}) {
  const isYoutube = platform === "youtube";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-3xl bg-[#0D1117] p-5 transition-transform duration-300 hover:-translate-y-1"
    >
      <Image
        src={imageSrc}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/50" />

      <StatusPill
        tone={isYoutube ? "youtube" : "facebook"}
        size="xs"
        icon={
          isYoutube ? (
            <YoutubeIcon className="h-3.5 w-3.5" />
          ) : (
            <FacebookIcon className="h-3.5 w-3.5" />
          )
        }
        className="absolute left-4 top-4"
      >
        {tag}
      </StatusPill>

      {isYoutube && (
        <div className="absolute inset-0 flex items-center justify-center">
          <PlayButtonBadge />
        </div>
      )}

      <div className="relative z-10 flex items-end justify-between gap-3">
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
        <ArrowCircleBadge size="sm" />
      </div>
    </a>
  );
}
