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
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { HeroMentorBar } from "@/modules/marketing/hero-mentor-bar";
import { HeroMetricsStrip } from "@/modules/marketing/hero-metrics-strip";
import { HeroMediaCollage } from "@/modules/marketing/hero-media-collage";

export function HeroSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const t = getCopy(locale).hero;

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      {/* Subtle Architectural Bangladesh Flag Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] dark:opacity-[0.09]"
      >
        <rect width="1000" height="600" fill="#006A4E" />
        <circle cx="450" cy="300" r="195" fill="#F42A41" />
      </svg>

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-5">
            <HeroMentorBar label={t.mentorBadge} />

            <div className="space-y-3">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                {siteConfig.name} — {t.tagline}
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                {t.titlePrefix}{" "}
                <span className="text-brand-teal">{t.titleHighlight}</span>{" "}
                {t.titleSuffix}
              </h1>
              <p className="max-w-lg text-sm text-muted-foreground sm:text-base leading-relaxed">
                {t.description}
              </p>
            </div>

            {/* Expressive 3-icon manpower mission chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "100% Legal & Low-Cost"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-2xs">
                <Globe2 className="h-3.5 w-3.5 text-accent" />
                {isBn ? "সরাসরি জব ও আবেদন" : "Direct Global Jobs"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-2xs">
                <TrendingUp className="h-3.5 w-3.5 text-brand-gold" />
                {isBn ? "দক্ষ ম্যানপাওয়ার ও অর্থনীতি" : "Manpower & Economy"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="rounded-full px-6 shadow-md"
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
                className="rounded-full px-6"
              >
                <Link href="/services">
                  <Briefcase className="h-4 w-4 text-brand-teal" />
                  {t.ctaSecondary}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <HeroMetricsStrip metrics={t.metrics} />
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6">
            <HeroMediaCollage
              featuredBadge={t.featuredBadge}
              featuredEyebrow={t.featuredEyebrow}
              featuredTitle={t.featuredTitle}
              miniCard1Title={t.miniCard1Title}
              miniCard1Sub={t.miniCard1Sub}
              miniCard2Title={t.miniCard2Title}
              miniCard2Sub={t.miniCard2Sub}
            />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
