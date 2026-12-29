"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Play } from "lucide-react";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import {
  BdFlagBackdrop,
  BdFlagIcon,
} from "@/components/shared/bd-flag-backdrop";
import { Button } from "@/components/ui/button";
import { HeroLiveStatus } from "@/modules/marketing/home/hero-live-status";
import { HeroInteractiveConsole } from "@/modules/marketing/home/hero-interactive-console";

export function HeroSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.hero;

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-6 xs:py-8 sm:py-10 lg:py-14">
        {/* Top Floating Live Telemetry Strip — Date, Time & Weather Always on Top */}
        <div className="hero-fade-up flex flex-col items-center justify-between gap-3 rounded-2xl bg-card/95 px-4 py-2.5 sm:flex-row sm:px-5">
          <Link
            href="/about"
            className="inline-flex items-center gap-2.5 text-xs font-bold text-foreground transition-colors hover:text-primary sm:text-[13px]"
          >
            <span className="relative h-7 w-7 shrink-0">
              <Image
                src="/images/abdurrahman.webp"
                alt="Abdur Rahman — Founder of HELPER"
                fill
                sizes="28px"
                className="rounded-full object-cover object-top"
              />
            </span>
            <span>{t.mentorBadge}</span>
            <BdFlagIcon className="h-3.5 w-5" />
          </Link>

          <HeroLiveStatus />
        </div>

        {/* Main Modern Asymmetric Stage */}
        <div className="grid items-center gap-8 pt-10 pb-8 sm:pt-14 sm:pb-12 lg:grid-cols-12 lg:gap-12 lg:pt-16 lg:pb-16">
          {/* Left 7 Columns: Oversized Editorial Typography + Direct Actions */}
          <div className="hero-fade-up hero-delay-1 space-y-6 lg:col-span-7">
            <h1 className="font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.1] text-foreground xs:text-4xl sm:text-5xl lg:text-[4.25rem]">
              {t.titlePrefix}{" "}
              <span className="my-1 inline-block rounded-2xl bg-[#006A4E] px-3.5 py-1 text-white">
                {t.titleHighlight}
              </span>{" "}
              {t.titleSuffix}
            </h1>

            <p className="type-lead max-w-xl text-foreground/85">
              {t.description}
            </p>

            <div className="flex flex-col gap-3 pt-1 xs:flex-row xs:flex-wrap xs:items-center">
              <Button
                asChild
                variant="accent"
                size="lg"
                className="w-full rounded-full px-8 transition-transform duration-200 hover:-translate-y-0.5 xs:w-auto"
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
                className="w-full rounded-full px-7 transition-transform duration-200 hover:-translate-y-0.5 xs:w-auto"
              >
                <Link href="/services">
                  <Briefcase className="h-4 w-4 text-primary" />
                  {t.ctaSecondary}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right 5 Columns: Creative Interactive 3-Step Goal Console */}
          <div className="hero-fade-up hero-delay-2 lg:col-span-5">
            <HeroInteractiveConsole isBn={isBn} />
          </div>
        </div>
      </Container>
    </section>
  );
}
