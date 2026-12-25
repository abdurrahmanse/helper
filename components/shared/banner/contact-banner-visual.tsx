"use client";

import Image from "next/image";
import { BadgeCheck } from "lucide-react";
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
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-card/95 p-3.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-teal">
            <Image
              src={APP_IMAGES.founderPortrait}
              alt="Abdur Rahman — HELPER"
              fill
              sizes="40px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1 truncate text-xs font-bold text-foreground">
              {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
              <BadgeCheck className="h-3.5 w-3.5 text-brand-teal" />
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              {isBn ? "ম্যানপাওয়ার গাইডেন্স ডেস্ক" : "Manpower Guidance Desk"}
            </p>
          </div>
        </div>
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal" />
      </div>
    </div>
  );
}
