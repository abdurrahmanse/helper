"use client";

import { Mail, MessageCircle, Play, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/links";
import { useFounderProfileQuery } from "@/modules/marketing/hooks";
import { FounderPortraitCollage } from "@/modules/marketing/founder/founder-portrait-collage";
import { FounderMetricsGrid } from "@/modules/marketing/founder/founder-metrics-grid";
import { useLocale } from "@/providers/locale-provider";
import { ActionButton, BdFlagBackdrop, Container } from "@/components/shared";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";

export function FounderProfileHero() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: t } = useFounderProfileQuery(locale);
  const waHref = buildWhatsAppUrl(
    "Hello Abdur Rahman, I visited your HELPER profile and would like career guidance."
  );

  return (
    <section className="relative overflow-hidden bg-radial-glow py-12 sm:py-16 lg:py-20">
      <BdFlagBackdrop variant="hero" />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <FounderPortraitCollage
              name={t.name}
              role={t.role}
              locationBadge={t.locationBadge}
              isBn={isBn}
            />
          </FadeIn>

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
              <h1 className="type-hero text-foreground">{t.headline}</h1>
              <p className="type-lead">{t.bio}</p>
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

            <FounderMetricsGrid metrics={t.metrics} />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
