"use client";

import Link from "next/link";
import { ArrowUpRight, Briefcase, Compass, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { Button } from "@/components/ui/button";
import { HeroMentorBar } from "@/modules/marketing/home/hero-mentor-bar";
import { HeroLiveStatus } from "@/modules/marketing/home/hero-live-status";

export function HeroSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.hero;

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-8 xs:py-10 sm:py-14 lg:py-20">
        {/* Top Live Editorial Utility Rail */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <HeroMentorBar label={t.mentorBadge} />
          <HeroLiveStatus />
        </div>

        {/* Centerpiece Editorial Headline — Dead-Center Over the Bangladesh Sun */}
        <div className="mx-auto flex max-w-4xl flex-col items-center space-y-6 py-10 text-center sm:py-14 lg:py-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-[13px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent"
            />
            {siteConfig.name} • {t.tagline}
          </p>

          <h1 className="font-display text-3xl font-extrabold tracking-tight leading-[1.12] text-foreground xs:text-4xl sm:text-5xl lg:text-[4rem]">
            {t.titlePrefix}{" "}
            <span className="relative inline-block text-primary underline decoration-accent decoration-4 underline-offset-8">
              {t.titleHighlight}
            </span>{" "}
            {t.titleSuffix}
          </h1>

          <p className="type-lead mx-auto max-w-2xl">{t.description}</p>

          {/* Centered High-Conversion CTA Cluster */}
          <div className="flex w-full flex-col items-center justify-center gap-3 pt-2 xs:w-auto xs:flex-row xs:flex-wrap">
            <Button
              asChild
              variant="accent"
              size="lg"
              className="w-full rounded-full px-8 xs:w-auto"
            >
              <Link href="/videos">
                <Play className="h-4 w-4 fill-current" />
                {t.ctaPrimary}
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="default"
              className="w-full rounded-full px-7 xs:w-auto"
            >
              <Link href="/services">
                <Briefcase className="h-4 w-4" />
                {t.ctaSecondary}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>

            <Link
              href="/assessment"
              className="inline-flex items-center gap-1.5 rounded-full bg-card px-5 py-3 text-sm font-bold text-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <Compass className="h-4 w-4 text-accent" />
              <span>{isBn ? "ফ্রি প্রস্তুতি যাচাই" : "Free Readiness Check"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
