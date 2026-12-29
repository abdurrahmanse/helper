"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, PlaneTakeoff } from "lucide-react";
import {
  ArrowCircleBadge,
  PlayButtonBadge,
  StatusPill,
} from "@/components/atoms";
import { YoutubeIcon } from "@/components/shared/social-icons";
import { useLocale } from "@/providers/locale-provider";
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
  const { isBn } = useLocale();

  return (
    <div className="space-y-3.5">
      {/* Main Editorial Boarding-Pass Video Stage */}
      <Link
        href="/videos"
        className="group relative block aspect-16/10 overflow-hidden rounded-[2rem] bg-[#0D1117]"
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
        <div className="absolute inset-0 bg-black/52" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006A4E] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white">
            <PlaneTakeoff className="h-3.5 w-3.5 text-amber-300" />
            BD → 190+
          </span>

          <StatusPill
            tone="youtube"
            size="xs"
            icon={<YoutubeIcon className="h-3.5 w-3.5" />}
          >
            {featuredBadge}
          </StatusPill>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <PlayButtonBadge size="lg" />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              {featuredEyebrow}
            </p>
            <p className="mt-1 font-display text-base font-bold leading-snug text-white sm:text-xl">
              {featuredTitle}
            </p>
          </div>
          <ArrowCircleBadge />
        </div>
      </Link>

      {/* Asymmetric Editorial Bento Pair: Photo Tile (7) + Patriotic Bottle-Green Promise Card (5) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
        <Link
          href="/services/international-cv"
          className="group relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117] sm:col-span-7 sm:aspect-auto sm:min-h-40"
        >
          <Image
            src="/images/cv-documents-desk.webp"
            alt="ATS CV and international passport document preparation"
            fill
            sizes="(max-width: 640px) 100vw, 30vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/55" />

          <span className="absolute left-4 top-4 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
            01
          </span>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
            <div>
              <p className="font-display text-base font-bold text-white">
                {miniCard1Title}
              </p>
              <p className="text-xs font-semibold text-white/95 sm:text-[13px]">
                {miniCard1Sub}
              </p>
            </div>
            <ArrowCircleBadge size="sm" />
          </div>
        </Link>

        <Link
          href="/destinations"
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#006A4E] p-5 text-white transition-transform duration-300 hover:-translate-y-0.5 sm:col-span-5 sm:min-h-40"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold text-white">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#C81E32]"
              />
              {isBn ? "০৳ দালাল ফি" : "$0 Broker"}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#C81E32]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <div className="pt-4">
            <p className="font-display text-lg font-extrabold leading-tight text-white">
              {miniCard2Title}
            </p>
            <p className="mt-1 text-xs font-semibold text-emerald-100 sm:text-[13px]">
              {miniCard2Sub}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
