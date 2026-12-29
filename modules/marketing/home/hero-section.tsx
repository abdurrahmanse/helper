"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  PlaneTakeoff,
  Play,
} from "lucide-react";
import { siteConfig } from "@/config/site";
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
    ? [
        "১০০% বৈধ ও সরকারি নিয়মে",
        "পাসপোর্ট সবসময় নিজের হাতে",
        "সরাসরি বিদেশি কোম্পানিতে আবেদন",
      ]
    : [
        "100% legal & government-verified",
        "Passport always stays in your hands",
        "Direct application to foreign employers",
      ];

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-6 xs:py-8 sm:py-10 lg:py-14">
        {/* Top Masthead Rail — Live Date, Time & Weather Always at the Top */}
        <div className="hero-fade-up flex flex-col items-center justify-between gap-3 border-b border-foreground/10 pb-5 sm:flex-row">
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

        {/* Main 7/5 Editorial Magazine Stage */}
        <div className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left 7 Columns: Monumental Display Headline + Primary CTAs */}
          <div className="hero-fade-up hero-delay-1 space-y-6 lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent sm:text-[13px]">
              <span
                aria-hidden="true"
                className="inline-block h-0.5 w-7 rounded-full bg-accent"
              />
              {siteConfig.name} • {t.tagline}
            </p>

            <h1 className="font-display text-3xl font-extrabold tracking-tight leading-[1.08] text-foreground xs:text-4xl sm:text-5xl lg:text-[4.1rem]">
              {t.titlePrefix}{" "}
              <span className="text-primary">{t.titleHighlight}</span>{" "}
              {t.titleSuffix}
            </h1>

            <div className="flex flex-col gap-3 pt-2 xs:flex-row xs:flex-wrap xs:items-center">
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
          </div>

          {/* Right 5 Columns: Creative Editorial Boarding-Pass Briefing Card */}
          <div className="hero-fade-up hero-delay-2 lg:col-span-5">
            <div className="space-y-5 rounded-[2rem] bg-card/95 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006A4E] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white">
                  <PlaneTakeoff className="h-3.5 w-3.5 text-amber-300" />
                  BD → 190+
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3 py-1 text-xs font-bold text-accent">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-accent"
                  />
                  {isBn ? "০৳ দালাল ফি" : "$0 Broker Fee"}
                </span>
              </div>

              <p className="type-lead text-foreground/90">{t.description}</p>

              <ul className="space-y-2.5 border-t border-border/70 pt-4">
                {trustPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-semibold text-foreground"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/assessment"
                className="group flex items-center justify-between rounded-2xl bg-secondary px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4" />
                  {isBn
                    ? "২ মিনিটে ফ্রি প্রস্তুতি যাচাই করুন"
                    : "Take 2-Min Free Readiness Check"}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
