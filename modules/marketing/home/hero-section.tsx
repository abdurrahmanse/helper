"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Globe2,
  Play,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { Button } from "@/components/ui/button";
import { HeroMentorBar } from "@/modules/marketing/home/hero-mentor-bar";
import { HeroMetricsStrip } from "@/modules/marketing/home/hero-metrics-strip";
import { HeroMediaCollage } from "@/modules/marketing/home/hero-media-collage";
import { HeroLiveStatus } from "@/modules/marketing/home/hero-live-status";

export function HeroSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.hero;

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative space-y-6 py-7 xs:py-9 sm:space-y-8 sm:py-12 lg:py-14">
        {/* Top Editorial Desk Rail: Verified Mentor + Visitor Live Time & Weather */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <HeroMentorBar label={t.mentorBadge} />
          <HeroLiveStatus />
        </div>

        {/* Main Asymmetric 12-Column Marketing Stage */}
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-0.5 w-6 rounded-full bg-accent"
                />
                {siteConfig.name} • {t.tagline}
              </p>

              <h1 className="type-hero text-foreground">
                {t.titlePrefix}{" "}
                <span className="inline-block rounded-2xl bg-primary/12 px-2.5 py-0.5 text-primary">
                  {t.titleHighlight}
                </span>{" "}
                {t.titleSuffix}
              </h1>

              <p className="type-lead max-w-xl">{t.description}</p>
            </div>

            {/* Expressive 3-icon manpower trust chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-foreground sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {isBn ? "১০০% বৈধ ও কম খরচ" : "100% Legal & Low-Cost"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-foreground sm:text-sm">
                <Globe2 className="h-4 w-4 text-accent" />
                {isBn ? "সরাসরি জব ও আবেদন" : "Direct Global Jobs"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-foreground sm:text-sm">
                <TrendingUp className="h-4 w-4 text-brand-gold" />
                {isBn ? "দক্ষ জনশক্তি ও অর্থনীতি" : "Manpower & Economy"}
              </span>
            </div>

            {/* High-conversion CTA cluster */}
            <div className="flex flex-col gap-3 pt-1 xs:flex-row xs:flex-wrap xs:items-center">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="w-full rounded-full px-7 xs:w-auto"
              >
                <Link href="/videos">
                  <Play className="h-4 w-4 fill-current" />
                  {t.ctaPrimary}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full rounded-full px-6 xs:w-auto"
              >
                <Link href="/services">
                  <Briefcase className="h-4 w-4 text-primary" />
                  {t.ctaSecondary}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Link
                href="/assessment"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-bold text-primary transition-colors hover:text-accent xs:justify-start"
              >
                <Compass className="h-4 w-4" />
                <span>{isBn ? "ফ্রি প্রস্তুতি যাচাই" : "Free Check"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <HeroMetricsStrip metrics={t.metrics} />
          </div>

          <div className="lg:col-span-6">
            <HeroMediaCollage
              featuredBadge={t.featuredBadge}
              featuredEyebrow={t.featuredEyebrow}
              featuredTitle={t.featuredTitle}
              miniCard1Title={t.miniCard1Title}
              miniCard1Sub={t.miniCard1Sub}
              miniCard2Title={t.miniCard2Title}
              miniCard2Sub={t.miniCard2Sub}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
