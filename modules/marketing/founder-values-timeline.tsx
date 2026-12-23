"use client";

import { ShieldAlert } from "lucide-react";
import { founderProfileData } from "@/data/about-profile";
import { useLocale } from "@/providers/locale-provider";
import { IconBox, Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

export function FounderValuesTimeline() {
  const { locale } = useLocale();
  const t = founderProfileData[locale].principles;

  return (
    <Section tone="muted" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        align="center"
      />

      <div className="grid gap-5 md:grid-cols-3">
        {t.items.map((item, idx) => (
          <FadeIn key={item.num} delay={idx * 0.07}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs">
              <span className="font-mono text-sm font-bold text-accent">
                {item.num}
              </span>
              <div className="mt-5 space-y-1.5">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.text}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <div className="mx-auto max-w-3xl rounded-3xl border border-teal/30 bg-teal-soft/60 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <IconBox variant="teal" size="md">
            <ShieldAlert className="h-5 w-5" />
          </IconBox>
          <div className="space-y-1.5">
            <h3 className="font-display text-base font-bold text-foreground">
              {t.promiseTitle}
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {t.promiseText}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
