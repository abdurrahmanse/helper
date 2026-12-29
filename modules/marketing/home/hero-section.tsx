"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CheckCircle2, Play } from "lucide-react";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import {
  BdFlagBackdrop,
  BdFlagIcon,
} from "@/components/shared/bd-flag-backdrop";
import { Button } from "@/components/ui/button";
import { HeroLiveStatus } from "@/modules/marketing/home/hero-live-status";

export function HeroSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.hero;

  const trustPoints = isBn
    ? ["১০০% বৈধ পথ", "০৳ দালাল খরচ", "সরাসরি আবেদন"]
    : ["100% Legal", "$0 Broker Fee", "Direct Apply"];

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-14 xs:py-16 sm:py-22 lg:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* 1. Single Centered Mentor Identity Pill */}
          <Link
            href="/about"
            className="hero-fade-up inline-flex items-center gap-2.5 rounded-full bg-card py-1.5 pl-1.5 pr-4 text-xs font-bold text-foreground transition-transform duration-200 hover:-translate-y-0.5 sm:text-[13px]"
          >
            <span className="relative h-6 w-6 shrink-0">
              <Image
                src="/images/abdurrahman.webp"
                alt="Abdur Rahman — Founder of HELPER"
                fill
                sizes="24px"
                className="rounded-full object-cover object-top"
              />
            </span>
            <span>{t.mentorBadge}</span>
            <BdFlagIcon className="h-3 w-4.5" />
          </Link>

          {/* 2. Commanding Headline + Lead */}
          <div className="hero-fade-up hero-delay-1 mt-6 max-w-3xl space-y-4">
            <h1 className="font-display text-3xl font-extrabold tracking-tight leading-[1.12] text-foreground xs:text-4xl sm:text-5xl lg:text-[3.85rem]">
              {t.titlePrefix}{" "}
              <span className="text-primary">{t.titleHighlight}</span>{" "}
              {t.titleSuffix}
            </h1>

            <p className="type-lead mx-auto max-w-2xl">{t.description}</p>
          </div>

          {/* 3. Clean 2-Button Conversion Bar */}
          <div className="hero-fade-up hero-delay-2 mt-8 flex w-full flex-col items-center justify-center gap-3 xs:w-auto xs:flex-row">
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
              variant="default"
              className="w-full rounded-full px-7 transition-transform duration-200 hover:-translate-y-0.5 xs:w-auto"
            >
              <Link href="/services">
                <Briefcase className="h-4 w-4" />
                {t.ctaSecondary}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* 4. Unified Structured Bottom Dock: Trust Proof + Live Location/Weather/Clock */}
          <div className="hero-fade-up hero-delay-3 mt-10 flex w-full flex-col items-center justify-between gap-3 rounded-2xl bg-card/95 px-5 py-3.5 sm:mt-12 lg:flex-row lg:px-6">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-bold text-foreground sm:text-[13px] lg:justify-start">
              {trustPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {point}
                </span>
              ))}
            </div>

            <div className="h-px w-full bg-border/60 lg:h-5 lg:w-px" />

            <HeroLiveStatus />
          </div>
        </div>
      </Container>
    </section>
  );
}
