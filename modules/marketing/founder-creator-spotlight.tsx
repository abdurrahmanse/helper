"use client";

import Image from "next/image";
import { ArrowUpRight, Play, ShieldCheck, TrendingUp } from "lucide-react";
import { founderProfileData } from "@/data/about-profile";
import { creatorChannels } from "@/modules/media/data";
import { useLocale } from "@/providers/locale-provider";
import {
  BdFlagBackdrop,
  BdFlagIcon,
  FacebookIcon,
  Section,
  SectionHeader,
  YoutubeIcon,
} from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

export function FounderCreatorSpotlight() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const profile = founderProfileData[locale];
  const t = profile.creatorHub;

  return (
    <Section tone="default" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 lg:grid-cols-12">
        {/* YouTube Visual Card */}
        <FadeIn className="lg:col-span-4">
          <a
            href={creatorChannels.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-[#0D1117] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/60 hover:shadow-xl"
          >
            <Image
              src="/images/country-gulf-canada.jpg"
              alt={t.youtubeTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50" />

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
              <YoutubeIcon className="h-3.5 w-3.5" />
              {t.youtubeTag}
            </span>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#0D1117] shadow-xl transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-white">
                {t.youtubeTitle}
              </h3>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D1117]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </FadeIn>

        {/* Facebook Visual Card */}
        <FadeIn delay={0.06} className="lg:col-span-4">
          <a
            href={creatorChannels.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-[#0D1117] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1877F2]/60 hover:shadow-xl"
          >
            <Image
              src="/images/engineering-tech.jpg"
              alt={t.facebookTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50" />

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
              <FacebookIcon className="h-3.5 w-3.5" />
              {t.facebookTag}
            </span>

            <div className="relative z-10 flex items-end justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-white">
                {t.facebookTitle}
              </h3>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D1117]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </FadeIn>

        {/* Patriotic Bangladesh Manpower Impact Card */}
        <FadeIn delay={0.12} className="lg:col-span-4">
          <div className="relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-3xl border border-primary/30 bg-card p-6 shadow-sm">
            <BdFlagBackdrop variant="card" />

            <div className="relative z-10 space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-secondary px-3 py-1 text-[11px] font-bold text-primary">
                <BdFlagIcon />
                {isBn ? "বাংলাদেশের সেবায়" : "For Bangladesh"}
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">
                {t.impactTitle}
              </h3>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5 text-brand-teal" />
                {t.impactSub}
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3 pt-4">
              {profile.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-border bg-background/85 p-3"
                >
                  <p
                    className={`font-display text-lg font-extrabold ${
                      idx % 2 === 0 ? "text-primary" : "text-accent"
                    }`}
                  >
                    {m.value}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>

            <p className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              {isBn ? "১০০% দালালমুক্ত ও স্বচ্ছ" : "100% Broker-Free & Honest"}
            </p>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
