"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Play,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/links";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { Button } from "@/components/ui/button";
import { HeroLiveStatus } from "@/modules/marketing/home/hero-live-status";
import { HeroFounderPortrait } from "@/modules/marketing/home/hero-founder-portrait";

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

  const trustPoints = isBn
    ? ["১০০% বৈধ ও সরকারি নিয়মে", "০৳ দালাল খরচ", "১৯০+ দেশের গাইড"]
    : ["100% Legal Process", "$0 Broker Fee", "190+ Countries"];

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

        {/* Main 7/5 Founder Editorial Marketing Stage */}
        <div className="grid items-center gap-10 pt-8 pb-6 sm:pt-12 sm:pb-10 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-14">
          {/* Left 7 Columns: Personal Brand Marketing Pitch & Direct Conversion */}
          <div className="hero-fade-up hero-delay-1 space-y-6 lg:col-span-7">
            <h1 className="font-display text-3xl font-extrabold tracking-[-0.02em] leading-[1.1] text-foreground xs:text-4xl sm:text-5xl lg:text-[4rem]">
              {t.titlePrefix}{" "}
              <span className="text-primary">{t.titleHighlight}</span>{" "}
              {t.titleSuffix}
            </h1>

            <p className="type-lead max-w-xl text-foreground/85">
              {t.description}
            </p>

            {/* Direct Conversion CTAs: Video + Instant WhatsApp + Services */}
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
                variant="default"
                className="w-full rounded-full bg-[#006A4E] px-7 text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#00553E] xs:w-auto"
              >
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  {isBn ? "হোয়াটসঅ্যাপে কথা বলুন" : "Chat on WhatsApp"}
                </a>
              </Button>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-bold text-foreground transition-colors hover:text-primary xs:justify-start"
              >
                <span>{t.ctaSecondary}</span>
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </Link>
            </div>

            {/* Structured Bottom Trust Bar */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-foreground/10 pt-5 text-sm font-semibold text-foreground">
              {trustPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {point}
                </span>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Signature Founder Editorial Portrait */}
          <div className="hero-fade-up hero-delay-2 lg:col-span-5">
            <HeroFounderPortrait isBn={isBn} tagline={t.tagline} />
          </div>
        </div>
      </Container>
    </section>
  );
}
