"use client";

import Image from "next/image";
import { Globe, Quote, Scale, ShieldCheck, UserCheck } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import {
  ActionButton,
  IconBox,
  Section,
  SectionHeader,
} from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const pillarIcons = [ShieldCheck, Scale, Globe];
const pillarVariants = ["teal", "accent", "primary"] as const;

export function AboutUsSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).about;

  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
              <Image
                src="/images/abdurrahman.jpg"
                alt="Abdur Rahman — Founder & Global Career Mentor at HELPER"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-top"
              />
            </div>

            <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-md sm:relative sm:z-10 sm:-mt-12 sm:ml-8">
              <p className="flex items-start gap-2 font-display text-sm font-bold text-primary">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{t.quote}</span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs leading-relaxed text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                <span>{t.disclaimer}</span>
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-6 space-y-6">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />

          <div className="space-y-3">
            {t.pillars.map((item, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-xs transition-colors hover:border-accent/40"
                >
                  <IconBox
                    variant={pillarVariants[idx % pillarVariants.length]}
                    size="md"
                  >
                    <Icon className="h-5 w-5" />
                  </IconBox>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <ActionButton href="/about" variant="outline" showArrow>
            <UserCheck className="h-4 w-4 text-brand-teal" />
            {t.readMore}
          </ActionButton>
        </FadeIn>
      </div>
    </Section>
  );
}
