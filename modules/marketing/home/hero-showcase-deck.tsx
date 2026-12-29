"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, PlaneTakeoff, ShieldCheck } from "lucide-react";
import {
  AnimatedMetricValue,
  ArrowCircleBadge,
  PlayButtonBadge,
  StatusPill,
} from "@/components/atoms";
import { YoutubeIcon } from "@/components/shared/social-icons";
import { useLocale } from "@/providers/locale-provider";
import type { HeroMetricItem } from "@/modules/marketing/types";

export function HeroShowcaseDeck({
  metrics,
  featuredBadge,
  featuredEyebrow,
  featuredTitle,
  miniCard1Title,
  miniCard1Sub,
  miniCard2Title,
  miniCard2Sub,
}: {
  metrics: readonly HeroMetricItem[];
  featuredBadge: string;
  featuredEyebrow: string;
  featuredTitle: string;
  miniCard1Title: string;
  miniCard1Sub: string;
  miniCard2Title: string;
  miniCard2Sub: string;
}) {
  const { isBn } = useLocale();

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Left 3 cols: Bold Bangladesh Bottle-Green Live Metrics Pillar */}
      <Link
        href="/destinations"
        className="group flex flex-col justify-between gap-5 rounded-[2rem] bg-[#006A4E] p-6 text-white transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-3"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#C81E32]"
            />
            {isBn ? "বাংলাদেশ → বিশ্ব" : "BD → Global"}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#C81E32]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 divide-x divide-white/15 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={idx === 0 ? "lg:pb-3" : "pl-3 lg:pl-0 lg:pt-3"}
            >
              <p className="font-display text-2xl font-extrabold leading-none text-white sm:text-3xl">
                <AnimatedMetricValue
                  value={m.value}
                  durationMs={1050 + idx * 180}
                />
              </p>
              <p className="mt-1 text-xs font-semibold text-emerald-100">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-xs font-bold text-emerald-100">
          <span>{miniCard2Title}</span>
          <span className="rounded-full bg-[#C81E32] px-2.5 py-0.5 text-white">
            {miniCard2Sub}
          </span>
        </div>
      </Link>

      {/* Center 6 cols: Wide Cinematic Boarding-Pass Video Stage */}
      <Link
        href="/videos"
        className="group relative block min-h-72 overflow-hidden rounded-[2rem] bg-[#0D1117] sm:min-h-88 lg:col-span-6"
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

        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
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

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              {featuredEyebrow}
            </p>
            <p className="mt-1 font-display text-lg font-bold leading-snug text-white sm:text-2xl">
              {featuredTitle}
            </p>
          </div>
          <ArrowCircleBadge />
        </div>
      </Link>

      {/* Right 3 cols: Vertical Split Stack (CV Visual + Anti-Broker Trust Card) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
        <Link
          href="/services/international-cv"
          className="group relative min-h-44 overflow-hidden rounded-[2rem] bg-[#0D1117]"
        >
          <Image
            src="/images/cv-documents-desk.webp"
            alt="ATS CV and international passport document preparation"
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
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
              <p className="text-xs font-semibold text-white/95">
                {miniCard1Sub}
              </p>
            </div>
            <ArrowCircleBadge size="sm" />
          </div>
        </Link>

        <Link
          href="/about"
          className="group flex flex-col justify-between gap-3 rounded-[2rem] bg-card p-5 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/12 text-accent">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </div>

          <div>
            <p className="font-display text-base font-extrabold text-foreground">
              {isBn ? "১০০% দালালমুক্ত গাইড" : "100% Broker-Free Guide"}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {isBn
                ? "পাসপোর্ট আর আবেদন সবসময় আপনার নিজের হাতে।"
                : "Your passport & portals always stay in your hands."}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
