"use client";

import { BadgeCheck } from "lucide-react";
import { ImageOverlayTile } from "@/components/cards";
import { BdFlagIcon } from "@/components/shared";
import { APP_IMAGES } from "@/constants";

export function AboutFounderCollage({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-12">
      <ImageOverlayTile
        src={APP_IMAGES.founderPortrait}
        alt="Abdur Rahman — Founder of HELPER"
        sizes="(max-width: 480px) 100vw, (max-width: 1024px) 66vw, 32vw"
        imageClassName="object-top"
        className="aspect-4/4 bg-[#0D1117] xs:col-span-8 xs:aspect-4/5"
      >
        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#07130E]/90 p-3.5 text-white backdrop-blur-md">
          <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold sm:text-base">
            {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
            <BadgeCheck className="h-4 w-4 text-emerald-400" />
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-white/80">
            <BdFlagIcon className="h-3 w-4" />
            {isBn ? "বাংলাদেশি ম্যানপাওয়ার গাইড" : "BD Manpower Guide"}
          </p>
        </div>
      </ImageOverlayTile>

      <div className="grid grid-cols-2 gap-3.5 xs:col-span-4 xs:flex xs:flex-col">
        <ImageOverlayTile
          src={APP_IMAGES.cvDocumentsDesk}
          alt="Legal documents and ATS CV"
          sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 18vw"
          className="min-h-36 flex-1 bg-muted"
        >
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
            {isBn ? "সিভি ও ডকুমেন্ট" : "CV & Docs"}
          </span>
        </ImageOverlayTile>

        <div className="flex min-h-36 flex-1 flex-col justify-between rounded-3xl bg-secondary p-4">
          <BdFlagIcon className="h-4 w-6" />
          <div>
            <p className="font-display text-xl font-extrabold text-primary">
              {isBn ? "০৳" : "$0"}
            </p>
            <p className="text-[11px] font-semibold text-secondary-foreground">
              {isBn ? "দালাল ফি • লিগ্যাল" : "Broker Fee • Legal"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
