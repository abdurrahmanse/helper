"use client";

import Image from "next/image";
import {
  ArrowRight,
  FileText,
  Globe2,
  PlaneTakeoff,
  Play,
  Stamp,
} from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import { destinationsPageData } from "@/data";
import { ActionButton, BdFlagBackdrop, BdFlagIcon } from "@/components/shared";

const stepIconMap = {
  globe: { icon: Globe2, color: "text-brand-teal bg-brand-teal/10" },
  "file-text": { icon: FileText, color: "text-accent bg-accent/10" },
  stamp: { icon: Stamp, color: "text-brand-gold bg-brand-gold/10" },
  plane: { icon: PlaneTakeoff, color: "text-primary bg-primary/10" },
} as const;

export function WorldwideGuidanceBanner() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { worldwideHero } = destinationsPageData;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
      <BdFlagBackdrop variant="card" pattern="rivers" />
      <div className="relative z-10 grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        {/* Left: Open-world message + 4 visual step tiles */}
        <div className="space-y-6 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/25 bg-brand-teal/10 px-3.5 py-1 text-xs font-semibold text-brand-teal">
            <BdFlagIcon className="h-3 w-4.5" />
            {isBn ? worldwideHero.badge.bn : worldwideHero.badge.en}
          </span>

          <div className="space-y-2.5">
            <h2 className="type-section text-foreground">
              {isBn ? worldwideHero.title.bn : worldwideHero.title.en}
            </h2>
            <p className="type-body max-w-xl">
              {isBn ? worldwideHero.subtitle.bn : worldwideHero.subtitle.en}
            </p>
          </div>

          {/* 4 visual universal process tiles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {worldwideHero.steps.map((step) => {
              const meta =
                stepIconMap[step.icon as keyof typeof stepIconMap] ??
                stepIconMap.globe;
              const StepIcon = meta.icon;
              return (
                <div
                  key={step.id}
                  className="flex flex-col gap-2 rounded-2xl border border-border/80 bg-background/70 p-3.5 transition-colors hover:border-accent/40"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${meta.color}`}
                  >
                    <StepIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold leading-snug text-foreground">
                      {isBn ? step.titleBn : step.title}
                    </p>
                    <p className="text-[10px] font-medium text-muted-foreground">
                      {isBn ? step.tagBn : step.tag}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ActionButton href="/contact" variant="accent" size="default">
              {isBn
                ? worldwideHero.ctaPrimary.bn
                : worldwideHero.ctaPrimary.en}
              <ArrowRight className="h-4 w-4" />
            </ActionButton>
            <ActionButton href="/videos" variant="outline" size="default">
              <Play className="h-3.5 w-3.5" />
              {isBn
                ? worldwideHero.ctaSecondary.bn
                : worldwideHero.ctaSecondary.en}
            </ActionButton>
          </div>
        </div>

        {/* Right: Full-bleed global routes visual */}
        <div className="relative aspect-16/11 overflow-hidden rounded-2xl border border-border bg-muted lg:col-span-5">
          <Image
            src="/images/hero-global-routes.svg"
            alt="Worldwide open career guidance routes"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl bg-background/90 px-3.5 py-2.5 backdrop-blur-md">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-foreground">
              <Globe2 className="h-4 w-4 text-brand-teal" />
              {isBn ? "১৯০+ দেশ • সরাসরি গাইড" : "190+ Countries • Direct Guide"}
            </span>
            <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground">
              {isBn ? "ওপেন" : "OPEN"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
