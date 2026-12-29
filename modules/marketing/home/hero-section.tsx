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
    ? ["১০০% বৈধ ও সরকারি নিয়মে", "০৳ দালাল খরচ", "সরাসরি কোম্পানিতে আবেদন"]
    : ["100% Legal Process", "$0 Broker Fee", "Direct Employer Apply"];

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-12 xs:py-16 sm:py-20 lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center sm:space-y-7">
          {/* Unified Centered Mentor Pill */}
          <Link
            href="/about"
            className="inline-flex items-center gap-2.5 rounded-full bg-card py-1.5 pl-1.5 pr-4 text-xs font-bold text-foreground transition-colors hover:bg-secondary sm:text-[13px]"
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

          {/* Commanding Clean Editorial Headline */}
          <div className="space-y-4">
            <h1 className="font-display text-3xl font-extrabold tracking-tight leading-[1.12] text-foreground xs:text-4xl sm:text-5xl lg:text-[3.75rem]">
              {t.titlePrefix}{" "}
              <span className="text-primary">{t.titleHighlight}</span>{" "}
              {t.titleSuffix}
            </h1>

            <p className="type-lead mx-auto max-w-2xl">{t.description}</p>
          </div>

          {/* Clean Balanced 2-Button CTA Row */}
          <div className="flex w-full flex-col items-center justify-center gap-3 pt-1 xs:w-auto xs:flex-row">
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
          </div>

          {/* Inline Trust Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-foreground/85 sm:text-sm">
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

          {/* Compact Centered Live Location, Weather & Real-Time Clock Pill */}
          <div className="pt-2">
            <HeroLiveStatus />
          </div>
        </div>
      </Container>
    </section>
  );
}
