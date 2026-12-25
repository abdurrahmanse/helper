"use client";

import Image from "next/image";

export function DefaultBannerVisual({
  imageSrc,
  imageAlt,
  badge,
}: {
  imageSrc: string;
  imageAlt?: string;
  badge?: string;
}) {
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]">
      <Image
        src={imageSrc}
        alt={imageAlt ?? "HELPER visual"}
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover"
      />
      {badge && (
        <span className="absolute left-3.5 top-3.5 rounded-full bg-card/95 px-3 py-1 text-[11px] font-bold text-foreground">
          {badge}
        </span>
      )}
    </div>
  );
}
