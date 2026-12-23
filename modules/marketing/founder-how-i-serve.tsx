"use client";

import { FileCheck2, Globe2, PlaySquare, ShieldCheck } from "lucide-react";
import { founderProfileData } from "@/data/about-profile";
import { useLocale } from "@/providers/locale-provider";
import { IconBox, Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const serveIcons = [PlaySquare, FileCheck2, Globe2, ShieldCheck];
const serveVariants = ["accent", "teal", "primary", "secondary"] as const;

export function FounderHowIServe() {
  const { locale } = useLocale();
  const t = founderProfileData[locale].howIServe;

  return (
    <Section tone="default" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {t.items.map((item, idx) => {
          const Icon = serveIcons[idx % serveIcons.length];
          return (
            <FadeIn key={item.title} delay={idx * 0.06}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
                <IconBox
                  variant={serveVariants[idx % serveVariants.length]}
                  size="lg"
                >
                  <Icon className="h-5 w-5" />
                </IconBox>
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
