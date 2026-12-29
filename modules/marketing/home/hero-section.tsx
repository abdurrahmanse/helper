"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Globe2,
  MessageCircle,
  Play,
  ShieldCheck,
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

  const trustChips = isBn
    ? [
        { icon: ShieldCheck, color: "text-primary bg-primary/12", label: "১০০% বৈধ পথ" },
        { icon: BadgeCheck, color: "text-accent bg-accent/12", label: "০৳ দালাল খরচ" },
        { icon: Globe2, color: "text-brand-gold bg-brand-gold-soft", label: "১৯০+ দেশের গাইড" },
      ]
    : [
        { icon: ShieldCheck, color: "text-primary bg-primary/12", label: "100% Legal" },
        { icon: BadgeCheck, color: "text-accent bg-accent/12", label: "$0 Broker Fee" },
        { icon: Globe2, color: "text-brand-gold bg-brand-gold-soft", label: "190+ Countries" },
      ];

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

        {/* Main 7/5 Modern Creative Marketing Stage */}
        <div className="grid items-center gap-10 pt-8 pb-6 sm:pt-12 sm:pb-10 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-14">
          {/* Left 7 Columns: Creative Editorial Pitch & Tactile CTAs */}
          <div className="hero-fade-up hero-delay-1 space-y-6 lg:col-span-7">
            {/* Editorial Mission Tag Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full bg-card px-3.5 py-1.5 text-xs font-bold text-foreground sm:text-[13px]">
              <BdFlagIcon className="h-3 w-4.5" />
              <span>
                {isBn
                  ? "দালালমুক্ত ক্যারিয়ার গাইড • স্বাধীন প্ল্যাটফর্ম"
                  : "Broker-Free Career Guide • Independent Platform"}
              </span>
            </div>

            {/* Expressive Display Headline with Hand-Drawn Crimson Curve */}
            <h1 className="font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.12] text-foreground xs:text-4xl sm:text-5xl lg:text-[4rem]">
              {t.titlePrefix}{" "}
              <span className="relative inline-block text-primary">
                {t.titleHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full"
                >
                  <path
                    d="M2 9.5C58 2.5 162 2.5 218 8.5"
                    stroke="#C81E32"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              {t.titleSuffix}
            </h1>

            {/* Framed Editorial Lead Bar */}
            <p className="type-lead max-w-xl border-l-[3px] border-primary pl-4 text-foreground/90">
              {t.description}
            </p>

            {/* Modern Tactile Conversion CTAs with Embedded Icon Badges */}
            <div className="flex flex-col gap-3 pt-1 xs:flex-row xs:flex-wrap xs:items-center">
              <Link
                href="/videos"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#C81E32] py-2 pl-2 pr-6 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B0182A] xs:w-auto sm:text-base"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#C81E32] transition-transform duration-200 group-hover:scale-105">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
                <span>{t.ctaPrimary}</span>
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#006A4E] py-2 pl-2 pr-6 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#00553E] xs:w-auto sm:text-base"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-[#052010] transition-transform duration-200 group-hover:scale-105">
                  <MessageCircle className="h-4 w-4 fill-current" />
                </span>
                <span>{isBn ? "হোয়াটসঅ্যাপে কথা বলুন" : "Chat on WhatsApp"}</span>
              </a>

              <Link
                href="/services"
                className="group inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-card px-5 py-3 text-sm font-bold text-foreground transition-colors hover:bg-secondary hover:text-primary xs:w-auto"
              >
                <span>{t.ctaSecondary}</span>
                <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Modern Editorial Proof Chips */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {trustChips.map((chip) => {
                const Icon = chip.icon;
                return (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-2 rounded-xl bg-card/95 px-3.5 py-2 text-xs font-bold text-foreground sm:text-[13px]"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-lg ${chip.color}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{chip.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Brand Value & Core Services Impact Showcase */}
          <div className="hero-fade-up hero-delay-2 lg:col-span-5">
            <HeroImpactShowcase isBn={isBn} />
          </div>
        </div>
      </Container>
    </section>
  );
}
