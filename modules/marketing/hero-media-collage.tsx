"use client";

import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { YoutubeIcon } from "@/components/shared/social-icons";

interface HeroMediaCollageProps {
  featuredBadge: string;
  featuredEyebrow: string;
  featuredTitle: string;
  miniCard1Title: string;
  miniCard1Sub: string;
  miniCard2Title: string;
  miniCard2Sub: string;
}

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
        className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-card shadow-xl"
      >
        <Image
          src="/images/engineering-tech.jpg"
          alt="Featured YouTube and Facebook global career walkthrough"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white shadow-lg">
          <YoutubeIcon className="h-3.5 w-3.5" />
          {featuredBadge}
        </span>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#061326] shadow-2xl transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
            {featuredEyebrow}
          </p>
          <p className="mt-1 font-display text-base font-bold text-white leading-snug sm:text-lg">
            {featuredTitle}
          </p>
        </div>
      </Link>

      <div className="grid grid-cols-2 gap-3.5">
        <Link
          href="/services/international-cv"
          className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card shadow-md"
        >
          <Image
            src="/images/cv-documents-desk.jpg"
            alt="ATS CV and international passport document preparation"
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/20 to-transparent p-3.5">
            <p className="text-xs font-bold text-white">{miniCard1Title}</p>
            <p className="text-[11px] text-white/80">{miniCard1Sub}</p>
          </div>
        </Link>

        <Link
          href="/destinations"
          className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card shadow-md"
        >
          <Image
            src="/images/country-uk-europe.jpg"
            alt="UK, Germany, UAE, Canada and Japan career destinations"
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/20 to-transparent p-3.5">
            <p className="text-xs font-bold text-white">{miniCard2Title}</p>
            <p className="text-[11px] text-white/80">{miniCard2Sub}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
