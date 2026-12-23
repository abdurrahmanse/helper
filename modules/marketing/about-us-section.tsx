"use client";

import Image from "next/image";
import {
  BadgeCheck,
  FileCheck2,
  Play,
  Quote,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { getCopy } from "@/data/i18n";
import { useLocale } from "@/providers/locale-provider";
import {
  ActionButton,
  BdFlagBackdrop,
  BdFlagIcon,
  IconBox,
  Section,
  SectionHeader,
} from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const pillarIcons = [ShieldCheck, FileCheck2, TrendingUp];
const pillarVariants = ["teal", "accent", "primary"] as const;

export function AboutUsSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const t = getCopy(locale).about;

  return (
    <Section id="about">
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
        <BdFlagBackdrop variant="card" pattern="nakshi" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Multi-Image Visual Founder Collage */}
          <FadeIn className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5">
              {/* Main Founder Portrait */}
              <div className="relative col-span-8 aspect-4/5 overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-lg">
                <Image
                  src="/images/abdurrahman.jpg"
                  alt="Abdur Rahman — Founder of HELPER"
                  fill
                  sizes="(max-width: 1024px) 66vw, 32vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-[#07130E]/90 p-3.5 text-white backdrop-blur-md">
                  <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold sm:text-base">
                    {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
                    <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-white/80">
                    <BdFlagIcon className="h-3 w-4" />
                    {isBn ? "বাংলাদেশি ম্যানপাওয়ার গাইড" : "BD Manpower Guide"}
                  </p>
                </div>
              </div>

              {/* Right Mini Supporting Visuals */}
              <div className="col-span-4 flex flex-col gap-3.5">
                <div className="relative flex-1 overflow-hidden rounded-3xl border border-border bg-muted shadow-md">
                  <Image
                    src="/images/cv-documents-desk.jpg"
                    alt="Legal documents and ATS CV"
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {isBn ? "সিভি ও ডকুমেন্ট" : "CV & Docs"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-3xl border border-primary/25 bg-secondary p-4 shadow-xs">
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
          </FadeIn>

          {/* Right: Minimal Mission + 3 Visual Pillars + Quote */}
          <FadeIn delay={0.08} className="space-y-5 lg:col-span-6">
            <SectionHeader
              eyebrow={t.eyebrow}
              title={t.title}
              description={t.description}
            />

            <div className="grid gap-3 sm:grid-cols-3">
              {t.pillars.map((item, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2.5 rounded-2xl border border-border bg-background/85 p-4 shadow-2xs transition-colors hover:border-primary/40"
                  >
                    <IconBox
                      variant={pillarVariants[idx % pillarVariants.length]}
                      size="sm"
                    >
                      <Icon className="h-4 w-4" />
                    </IconBox>
                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-border bg-muted/60 p-4">
              <p className="flex items-start gap-2 font-display text-sm font-bold text-primary">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{t.quote}</span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                <span>{t.disclaimer}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ActionButton href="/about" variant="default" showArrow>
                <UserCheck className="h-4 w-4" />
                {t.readMore}
              </ActionButton>
              <ActionButton href="/videos" variant="outline">
                <Play className="h-3.5 w-3.5 fill-current text-accent" />
                {isBn ? "ভিডিও গাইড" : "Video Guides"}
              </ActionButton>
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
