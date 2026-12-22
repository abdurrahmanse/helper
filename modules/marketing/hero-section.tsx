"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Globe2,
  Play,
  Sparkles,
  Video,
} from "lucide-react";
import { YoutubeIcon } from "@/components/shared/social-icons";
import { SocialLinksBar } from "@/components/shared/social-links-bar";
import { siteConfig } from "@/config/site";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

const metricIcons = [Video, Globe2, BadgeCheck];

export function HeroSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).hero;

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45" />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1.5 pr-3.5 text-xs font-semibold text-foreground shadow-xs">
                <span className="relative h-6 w-6 overflow-hidden rounded-full border border-border">
                  <Image
                    src="/images/abdurrahman.jpg"
                    alt="Abdur Rahman — Founder of HELPER"
                    fill
                    sizes="24px"
                    className="object-cover object-top"
                  />
                </span>
                {t.mentorBadge}
              </span>
              <SocialLinksBar variant="pills" />
            </div>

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
              <Button asChild size="lg" className="rounded-full px-6 shadow-md">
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

            <div className="grid grid-cols-1 gap-4 border-t border-border pt-6 xs:grid-cols-3">
              {t.metrics.map((m, idx) => {
                const Icon = metricIcons[idx % metricIcons.length];
                return (
                  <div key={m.label} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-accent" />
                      <p className="font-display text-2xl font-bold text-primary sm:text-3xl">
                        {m.value}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6">
            <div className="space-y-3.5">
              <Link
                href="/videos"
                className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-card shadow-xl"
              >
                <Image
                  src="/images/engineering-tech.jpg"
                  alt="Featured YouTube and Facebook global career walkthrough"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white shadow-lg">
                  <YoutubeIcon className="h-3.5 w-3.5" />
                  {t.featuredBadge}
                </span>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#061326] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-6 w-6 fill-current" />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                    {t.featuredEyebrow}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white leading-snug sm:text-lg">
                    {t.featuredTitle}
                  </p>
                </div>
              </Link>

              <div className="grid grid-cols-2 gap-3.5">
                <Link
                  href="/services/international-cv"
                  className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card shadow-md"
                >
                  <Image
                    src="/images/cv-documents-desk.jpg"
                    alt="ATS CV and international passport document preparation"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3.5">
                    <p className="text-xs font-bold text-white">
                      {t.miniCard1Title}
                    </p>
                    <p className="text-[11px] text-white/80">
                      {t.miniCard1Sub}
                    </p>
                  </div>
                </Link>

                <Link
                  href="/destinations"
                  className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card shadow-md"
                >
                  <Image
                    src="/images/country-uk-europe.jpg"
                    alt="UK, Germany, UAE, Canada and Japan career destinations"
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3.5">
                    <p className="text-xs font-bold text-white">
                      {t.miniCard2Title}
                    </p>
                    <p className="text-[11px] text-white/80">
                      {t.miniCard2Sub}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
