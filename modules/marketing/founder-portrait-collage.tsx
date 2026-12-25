"use client";

import Image from "next/image";
import { BadgeCheck, FileCheck2, Globe2 } from "lucide-react";
import { SocialLinksBar } from "@/components/shared";

interface FounderPortraitCollageProps {
  name: string;
  role: string;
  locationBadge: string;
  isBn: boolean;
}

export function FounderPortraitCollage({
  name,
  role,
  locationBadge,
  isBn,
}: FounderPortraitCollageProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-12">
      <div className="relative aspect-4/4 overflow-hidden rounded-3xl bg-card xs:col-span-8 xs:aspect-4/5">
        <Image
          src="/images/abdurrahman.jpg"
          alt={`${name} — ${role}`}
          fill
          preload
          sizes="(max-width: 480px) 100vw, (max-width: 1024px) 66vw, 32vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 bg-[#090E17]/80 p-4 text-white backdrop-blur-xs sm:p-5">
          <p className="inline-flex items-center gap-1.5 font-display text-lg font-bold sm:text-xl">
            {name}
            <BadgeCheck className="h-5 w-5 text-emerald-400" />
          </p>
          <p className="mt-0.5 text-[11px] text-white/80">{role}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 xs:col-span-4 xs:flex xs:flex-col">
        <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-card">
          <Image
            src="/images/cv-documents-desk.jpg"
            alt="International CV and passport desk"
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 18vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 text-[10px] font-bold text-white">
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span className="truncate">
              {isBn ? "সিভি ও ডকুমেন্ট" : "CV & Docs"}
            </span>
          </div>
        </div>

        <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-card">
          <Image
            src="/images/country-uk-europe.jpg"
            alt="Worldwide career destinations"
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 18vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 text-[10px] font-bold text-white">
            <Globe2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
            <span className="truncate">
              {isBn ? "বিশ্বব্যাপী গাইড" : "Worldwide"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card/90 px-4 py-3 backdrop-blur-md xs:col-span-12">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
          <Globe2 className="h-4 w-4 text-brand-teal" />
          {locationBadge}
        </span>
        <SocialLinksBar variant="icons" />
      </div>
    </div>
  );
}
