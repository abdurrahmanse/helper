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
        className="group relative block aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]"
      >
        <Image
          src="/images/engineering-tech.jpg"
          alt="Featured YouTube and Facebook global career walkthrough"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/45" />

        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white">
          <YoutubeIcon className="h-3.5 w-3.5" />
          {featuredBadge}
        </span>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#07130E] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
            <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
          </span>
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
            src="/images/cv-documents-desk.jpg"
            alt="ATS CV and international passport document preparation"
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <p className="text-xs font-bold text-white">{miniCard1Title}</p>
            <p className="text-[11px] text-white/80">{miniCard1Sub}</p>
          </div>
        </Link>

        <Link
          href="/destinations"
          className="group relative aspect-16/10 overflow-hidden rounded-2xl bg-[#0D1117]"
        >
          <Image
            src="/images/country-uk-europe.jpg"
            alt="Worldwide legal career destinations"
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <p className="text-xs font-bold text-white">{miniCard2Title}</p>
            <p className="text-[11px] text-white/80">{miniCard2Sub}</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
