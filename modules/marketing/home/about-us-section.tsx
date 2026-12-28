"use client";

import {
  FileCheck2,
  Play,
  Quote,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { useSiteCopyQuery } from "@/modules/marketing/page-config-hooks";
import { useLocale } from "@/providers/locale-provider";
import { AboutFounderCollage } from "@/modules/marketing/home/about-founder-collage";
import {
  ActionButton,
  BdFlagBackdrop,
  IconBox,
  Section,
  SectionHeader,
} from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const pillarIcons = [ShieldCheck, FileCheck2, TrendingUp];
const pillarVariants = ["teal", "accent", "primary"] as const;

export function AboutUsSection() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: siteCopy } = useSiteCopyQuery(locale);
  const t = siteCopy.about;

  return (
    <Section id="about">
      <div className="relative overflow-hidden rounded-[2rem] bg-card p-6 sm:p-8 lg:p-10">
        <BdFlagBackdrop variant="card" pattern="rivers" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <AboutFounderCollage isBn={isBn} />
          </FadeIn>

          <FadeIn delay={0.08} className="space-y-5 lg:col-span-6">
            <SectionHeader
              eyebrow={t.eyebrow}
              title={t.title}
              description={t.description}
            />

            <div className="grid gap-3 sm:grid-cols-3">
              {t.pillars.map((item, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2.5 rounded-2xl bg-muted/60 p-4"
                  >
                    <IconBox
                      variant={pillarVariants[idx % pillarVariants.length]}
                      size="sm"
                    >
                      <Icon className="h-4 w-4" />
                    </IconBox>
                    <div>
                      <h3 className="text-xs font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-muted/60 p-4">
              <p className="flex items-start gap-2 font-display text-sm font-bold text-primary">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{t.quote}</span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                <span>{t.disclaimer}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <ActionButton href="/about" variant="default" showArrow>
                <UserCheck className="h-4 w-4" />
                {t.readMore}
              </ActionButton>
              <ActionButton href="/videos" variant="outline">
                <Play className="h-3.5 w-3.5 fill-current text-accent" />
                {isBn ? "ভিডিও গাইড" : "Video Guides"}
              </ActionButton>
            </div>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
