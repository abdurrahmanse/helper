"use client";

import Link from "next/link";
import Image from "next/image";
import { PlayButtonBadge, StatusPill } from "@/components/atoms";
import { YoutubeIcon } from "@/components/shared/social-icons";
import type { HeroMediaCollageProps } from "@/modules/marketing/types";

export function HeroMediaCollage({
  featuredBadge,
  featuredEyebrow,
  featuredTitle,
  miniCard1Title,
  miniCard1Sub,
  miniCard2Title,
  miniCard2Sub,
}: HeroMediaCollageProps) {
  return (
    <div className="space-y-3.5">
      <Link
        href="/videos"
        className="group relative block aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]"
      >
        <Image
          src="/images/engineering-tech.webp"
          alt="Featured YouTube and Facebook global career walkthrough"
          fill
          preload
          fetchPriority="high"
          quality={80}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/55" />

        <StatusPill
          tone="youtube"
          size="xs"
          icon={<YoutubeIcon className="h-3.5 w-3.5" />}
          className="absolute left-3.5 top-3.5"
        >
          {featuredBadge}
        </StatusPill>

        <div className="absolute inset-0 flex items-center justify-center">
          <PlayButtonBadge />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            {featuredEyebrow}
          </p>
          <p className="mt-0.5 font-display text-sm font-bold leading-snug text-white sm:text-lg">
            {featuredTitle}
          </p>
        </div>
      </Link>

      <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-2">
        <Link
          href="/services/international-cv"
          className="group relative aspect-16/10 overflow-hidden rounded-2xl bg-[#0D1117]"
        >
          <Image
            src="/images/cv-documents-desk.webp"
            alt="ATS CV and international passport document preparation"
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <p className="text-sm font-bold text-white">{miniCard1Title}</p>
            <p className="text-xs text-white/95 sm:text-[13px]">{miniCard1Sub}</p>
          </div>
        </Link>

        <Link
          href="/destinations"
          className="group relative aspect-16/10 overflow-hidden rounded-2xl bg-[#0D1117]"
        >
          <Image
            src="/images/country-uk-europe.webp"
            alt="Worldwide legal career destinations"
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <p className="text-sm font-bold text-white">{miniCard2Title}</p>
            <p className="text-xs text-white/95 sm:text-[13px]">{miniCard2Sub}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
