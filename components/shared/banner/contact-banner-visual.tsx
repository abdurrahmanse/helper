"use client";

import Image from "next/image";
import { FounderAvatarBadge } from "@/components/atoms";
import { APP_IMAGES } from "@/constants";

export function ContactBannerVisual({ isBn }: { isBn: boolean }) {
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-card">
      <Image
        src={APP_IMAGES.heroGlobalRoutes}
        alt="HELPER Bangladesh to Worldwide desk"
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover"
      />
      <FounderAvatarBadge
        name={isBn ? "আবদুর রহমান" : "Abdur Rahman"}
        subtitle={isBn ? "ম্যানপাওয়ার গাইডেন্স ডেস্ক" : "Manpower Guidance Desk"}
        trailing={
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal" />
        }
        className="absolute inset-x-4 bottom-4 rounded-2xl bg-card/95 p-3.5 backdrop-blur-md"
      />
    </div>
  );
}
