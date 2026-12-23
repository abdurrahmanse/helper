"use client";

import Image from "next/image";
import {
  BadgeCheck,
  CheckCircle2,
  Eye,
  FileCheck2,
  Globe2,
  Mail,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { founderProfileData } from "@/data/about-profile";
import { useLocale } from "@/providers/locale-provider";
import {
  ActionButton,
  Container,
  SocialLinksBar,
} from "@/components/shared";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";

const metricIcons = [Eye, Globe2, CheckCircle2, ShieldCheck];
const metricColors = [
  "text-brand-teal bg-brand-teal/10",
  "text-accent bg-accent/10",
  "text-primary bg-primary/10",
  "text-brand-violet bg-brand-violet/10",
];
const metricValueColors = [
  "text-brand-teal",
  "text-accent",
  "text-primary",
  "text-brand-violet",
];

export function FounderProfileHero() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const t = founderProfileData[locale];
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Abdur Rahman, I visited your HELPER profile and would like career guidance."
  )}`;

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-12 sm:py-16 lg:py-20">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
      {/* Subtle Architectural Bangladesh Flag Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] dark:opacity-[0.08]"
      >
        <rect width="1000" height="600" fill="#006A4E" />
        <circle cx="450" cy="300" r="195" fill="#F42A41" />
      </svg>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Creative Multi-Image Collage Column */}
          <FadeIn className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5">
              {/* Main Founder Portrait */}
              <div className="relative col-span-8 aspect-4/5 overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
                <Image
                  src="/images/abdurrahman.jpg"
                  alt={`${t.name} — ${t.role}`}
                  fill
                  preload
                  sizes="(max-width: 1024px) 66vw, 32vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#090E17]/95 via-[#090E17]/40 to-transparent p-5 text-white">
                  <p className="inline-flex items-center gap-1.5 font-display text-lg font-bold sm:text-xl">
                    {t.name}
                    <BadgeCheck className="h-5 w-5 text-emerald-400" />
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/80">{t.role}</p>
                </div>
              </div>

              {/* Stacked Supporting Visuals */}
              <div className="col-span-4 flex flex-col gap-3.5">
                <div className="relative flex-1 overflow-hidden rounded-3xl border border-border bg-card shadow-md">
                  <Image
                    src="/images/cv-documents-desk.jpg"
                    alt="International CV and passport desk"
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 text-[10px] font-bold text-white">
                    <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                    <span className="truncate">
                      {isBn ? "সিভি ও ডকুমেন্ট" : "CV & Docs"}
                    </span>
                  </div>
                </div>

                <div className="relative flex-1 overflow-hidden rounded-3xl border border-border bg-card shadow-md">
                  <Image
                    src="/images/country-uk-europe.jpg"
                    alt="Worldwide career destinations"
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 text-[10px] font-bold text-white">
                    <Globe2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span className="truncate">
                      {isBn ? "বিশ্বব্যাপী গাইড" : "Worldwide"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Glass Desk Strip */}
              <div className="col-span-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-xs backdrop-blur-md">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Globe2 className="h-4 w-4 text-brand-teal" />
                  {t.locationBadge}
                </span>
                <SocialLinksBar variant="icons" />
              </div>
            </div>
          </FadeIn>

          {/* Bio & Interactive Metrics Column */}
          <FadeIn delay={0.08} className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="accent"
                className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[11px]"
              >
                <Sparkles className="h-3 w-3" />
                {t.eyebrow}
              </Badge>
              <Badge variant="teal" className="text-[11px]">
                {siteConfig.name}
              </Badge>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                {t.headline}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ActionButton href="/contact" variant="accent" size="lg" showArrow>
                <Mail className="h-4 w-4" />
                {isBn ? "সরাসরি যোগাযোগ" : "Contact Directly"}
              </ActionButton>
              <ActionButton
                href={waHref}
                external
                variant="outline"
                size="lg"
                className="border-[#25D366]/50 text-[#15803d] hover:bg-[#25D366]/10 dark:text-[#4ade80]"
              >
                <MessageCircle className="h-4 w-4" />
                {isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
              </ActionButton>
              <ActionButton href="/videos" variant="secondary" size="lg">
                <Play className="h-4 w-4 fill-current" />
                {isBn ? "ভিডিও" : "Videos"}
              </ActionButton>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-border pt-6 sm:grid-cols-4">
              {t.metrics.map((m, idx) => {
                const Icon = metricIcons[idx % metricIcons.length];
                const colorClass = metricColors[idx % metricColors.length];
                return (
                  <div
                    key={m.label}
                    className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-3.5 shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl ${colorClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className={`font-display text-xl font-extrabold ${metricValueColors[idx % metricValueColors.length]}`}>
                        {m.value}
                      </p>
                      <p className="text-[11px] leading-tight text-muted-foreground">
                        {m.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
