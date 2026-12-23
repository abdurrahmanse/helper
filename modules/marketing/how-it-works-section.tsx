"use client";

import Image from "next/image";
import { ClipboardList, FilePenLine, FolderCheck, Send } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { IconBox, Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const stepIcons = [ClipboardList, FilePenLine, FolderCheck, Send];
const stepVariants = ["secondary", "accent", "teal", "primary"] as const;

export function HowItWorksSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).process;

  return (
    <Section id="how-it-works" tone="muted" containerClassName="space-y-12">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="center"
      />

      <div className="relative">
        <div className="pointer-events-none absolute left-10 right-10 top-11 hidden border-t border-dashed border-primary/25 lg:block" />
        <div className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((s, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <FadeIn key={s.num} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <IconBox
                      variant={stepVariants[idx % stepVariants.length]}
                      size="md"
                    >
                      <Icon className="h-5 w-5" />
                    </IconBox>
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      {s.num}
                    </span>
                  </div>
                  <div className="mt-6 space-y-1.5">
                    <h3 className="font-display text-base font-bold text-foreground">
                      {s.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {s.caption}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <FadeIn delay={0.12}>
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-md">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src="/images/visual-direct-apply.svg"
              alt="Direct application pathway connecting global applicants straight to international employers"
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
