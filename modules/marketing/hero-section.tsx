"use client";

import Link from "next/link";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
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
  const t = getCopy(locale).hero;

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45" />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-6">
            <HeroMentorBar label={t.mentorBadge} />

            <div className="space-y-3">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                {siteConfig.name} — {t.tagline}
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {t.titlePrefix}{" "}
                <span className="text-accent">{t.titleHighlight}</span>{" "}
                {t.titleSuffix}
              </h1>
              <p className="max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
                {t.description}
              </p>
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
