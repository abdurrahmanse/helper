"use client";

import Image from "next/image";
import { BadgeCheck, Globe2, Mail, MessageCircle, Play } from "lucide-react";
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

export function FounderProfileHero() {
  const { locale } = useLocale();
  const t = founderProfileData[locale];
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Abdur Rahman, I visited your HELPER profile and would like career guidance."
  )}`;

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-14 sm:py-20">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Portrait Column */}
          <FadeIn className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl">
                <Image
                  src="/images/abdurrahman.jpg"
                  alt={`${t.name} — ${t.role}`}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0D1117]/90 via-[#0D1117]/35 to-transparent p-6 text-white">
                  <p className="inline-flex items-center gap-1.5 font-display text-xl font-bold">
                    {t.name}
                    <BadgeCheck className="h-5 w-5 text-teal" />
                  </p>
                  <p className="mt-0.5 text-xs text-white/80">{t.role}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Globe2 className="h-4 w-4 text-teal" />
                  {t.locationBadge}
                </span>
                <SocialLinksBar variant="icons" />
              </div>
            </div>
          </FadeIn>

          {/* Bio & Credentials Column */}
          <FadeIn delay={0.08} className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent" className="uppercase tracking-wider text-[11px]">
                {t.eyebrow}
              </Badge>
              <Badge variant="teal" className="text-[11px]">
                HELPER — {siteConfig.name}
              </Badge>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {t.headline}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ActionButton href="/contact" variant="accent" size="lg" showArrow>
                <Mail className="h-4 w-4" />
                {locale === "bn" ? "সরাসরি যোগাযোগ" : "Contact Directly"}
              </ActionButton>
              <ActionButton
                href={waHref}
                external
                variant="outline"
                size="lg"
                className="border-[#25D366]/50 text-[#15803d] hover:bg-[#25D366]/10 dark:text-[#4ade80]"
              >
                <MessageCircle className="h-4 w-4" />
                {locale === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
              </ActionButton>
              <ActionButton href="/videos" variant="secondary" size="lg">
                <Play className="h-4 w-4 fill-current" />
                {locale === "bn" ? "ভিডিও দেখুন" : "Watch Videos"}
              </ActionButton>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
              {t.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-border bg-card p-3.5 shadow-xs"
                >
                  <p className="font-display text-2xl font-extrabold text-foreground">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
