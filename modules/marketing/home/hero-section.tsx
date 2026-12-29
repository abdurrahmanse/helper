"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Globe2,
  Play,
  ShieldCheck,
  Sparkles,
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
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-8 xs:py-10 sm:py-16 lg:py-20">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <HeroMentorBar label={t.mentorBadge} />

            <div className="space-y-3">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                {siteConfig.name} — {t.tagline}
              </p>
              <h1 className="type-hero text-foreground">
                {t.titlePrefix}{" "}
                <span className="text-brand-teal">{t.titleHighlight}</span>{" "}
                {t.titleSuffix}
              </h1>
              <p className="type-lead max-w-lg">
                {t.description}
              </p>
            </div>

            {/* Expressive 3-icon manpower mission chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-foreground sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-brand-teal" />
                {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "100% Legal & Low-Cost"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-foreground sm:text-sm">
                <Globe2 className="h-4 w-4 text-accent" />
                {isBn ? "সরাসরি জব ও আবেদন" : "Direct Global Jobs"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-[13px] font-semibold text-foreground sm:text-sm">
                <TrendingUp className="h-4 w-4 text-brand-gold" />
                {isBn ? "দক্ষ ম্যানপাওয়ার ও অর্থনীতি" : "Manpower & Economy"}
              </span>
            </div>

            <div className="flex flex-col gap-3 pt-1 xs:flex-row xs:flex-wrap xs:items-center">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="w-full rounded-full px-6 xs:w-auto"
              >
                <Link href="/videos">
                  <Play className="h-4 w-4 fill-current" />
                  {t.ctaPrimary}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full rounded-full px-6 xs:w-auto"
              >
                <Link href="/services">
                  <Briefcase className="h-4 w-4 text-brand-teal" />
                  {t.ctaSecondary}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <HeroMetricsStrip metrics={t.metrics} />
          </div>

          <div className="space-y-3.5 lg:col-span-6">
            <HeroLiveStatus />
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
