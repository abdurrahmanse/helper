"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  MessageCircle,
  Play,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/links";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import {
  BdFlagBackdrop,
  BdFlagIcon,
} from "@/components/shared/bd-flag-backdrop";
import { HeroLiveStatus } from "@/modules/marketing/home/hero-live-status";
import { HeroImpactShowcase } from "@/modules/marketing/home/hero-impact-showcase";

export function HeroSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.hero;

  const waHref = buildWhatsAppUrl(
    isBn
      ? "আসসালামু আলাইকুম আবদুর রহমান ভাই, বিদেশে বৈধভাবে চাকরির ব্যাপারে আপনার সাহায্য চাই।"
      : "Hello Abdur Rahman, I would like guidance on legal overseas job applications."
  );

  const brandPillars = isBn
    ? ["দালাল ও গোপন চার্জ নেই", "সরাসরি সরকারি নিয়মে", "বিনামূল্যে ভিডিও গাইড"]
    : ["Zero Brokers", "Official Process Only", "Free Video Guides"];

  const featuredCorridors = isBn
    ? ["ইউকে", "জার্মানি", "কানাডা", "দুবাই", "জাপান"]
    : ["UK", "Germany", "Canada", "UAE", "Japan"];

  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative py-6 xs:py-8 sm:py-10 lg:py-14">
        {/* Top Live Utility Strip — Date, Time & Weather Always on Top */}
        <div className="hero-fade-up flex flex-col items-center justify-between gap-2.5 border-b border-foreground/10 pb-4 sm:flex-row">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-primary sm:text-[13px]">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {siteConfig.name} •{" "}
            {isBn ? "বাংলাদেশ থেকে বিশ্বজুড়ে" : "From Bangladesh to the World"}
          </span>

          <HeroLiveStatus />
        </div>

        {/* Main 7/5 Modern Editorial Stage */}
        <div className="grid items-center gap-10 pt-8 pb-6 sm:pt-12 sm:pb-10 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-14">
          {/* Left 7 Columns: Clean, Airy, High-Contrast Editorial Pitch */}
          <div className="hero-fade-up hero-delay-1 space-y-6 lg:col-span-7">
            {/* Modern Editorial Brand Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-card/95 px-4 py-1.5 text-xs font-bold tracking-wide text-foreground sm:text-sm">
              <BdFlagIcon className="h-3.5 w-5 shrink-0" />
              <span className="text-primary">
                {isBn
                  ? "দালালমুক্ত ক্যারিয়ার গাইড"
                  : "Broker-Free Career Guide"}
              </span>
              <span aria-hidden="true" className="text-foreground/30">
                •
              </span>
              <span className="text-accent">
                {isBn ? "কোনো এজেন্সি নয়" : "Not an Agency"}
              </span>
            </div>

            {/* Monumental Editorial Display Typography */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-foreground sm:text-5xl lg:text-[4.25rem]">
                <span className="block">{t.titlePrefix}</span>
                <span className="relative mt-1 inline-block text-primary">
                  <span className="relative z-10">{t.titleHighlight}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 -z-0 h-2.5 w-full rounded-sm bg-accent/18 sm:h-3"
                  />
                </span>
                <span className="block">{t.titleSuffix}</span>
              </h1>

              <p className="type-lead max-w-xl text-foreground/85">
                {t.description}
              </p>
            </div>

            {/* Clean Verbal Brand Promise Strip (Zero Numbers/Countdowns) */}
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-foreground/90 sm:text-sm">
              {brandPillars.map((pillar) => (
                <li key={pillar} className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            {/* Sleek 2-Pill Modern CTA Bar */}
            <div className="flex flex-col gap-3 pt-1 xs:flex-row xs:flex-wrap xs:items-center">
              <Link
                href="/videos"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C81E32] px-7 py-3.5 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B0182A] xs:w-auto sm:text-base"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{t.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:bg-secondary xs:w-auto sm:text-base"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-[#052010]">
                  <MessageCircle className="h-3.5 w-3.5 fill-current" />
                </span>
                <span>{isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  01705-952160
                </span>
              </a>
            </div>

            {/* Clean Global Legal Corridors Strip */}
            <div className="flex flex-wrap items-center gap-2 border-t border-foreground/10 pt-5">
              <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Globe2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {isBn ? "জনপ্রিয় রুট:" : "Popular Routes:"}
              </span>
              {featuredCorridors.map((country) => (
                <Link
                  key={country}
                  href="/destinations"
                  className="rounded-full bg-card/95 px-3 py-1 text-xs font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {country}
                </Link>
              ))}
              <Link
                href="/destinations"
                className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span>{isBn ? "সব দেশ" : "All Countries"}</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Right 5 Columns: Cost Savings Proof & Complete 6-Service Brand Board */}
          <div className="hero-fade-up hero-delay-2 lg:col-span-5">
            <HeroImpactShowcase isBn={isBn} />
          </div>
        </div>
      </Container>
    </section>
  );
}
