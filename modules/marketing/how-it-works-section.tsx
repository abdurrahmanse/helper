"use client";

import Image from "next/image";
import {
  ClipboardList,
  FilePenLine,
  FolderCheck,
  Send,
} from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { FadeIn } from "@/components/motion/fade-in";

const stepIcons = [ClipboardList, FilePenLine, FolderCheck, Send];

export function HowItWorksSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).process;

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-border bg-muted/40 py-20 sm:py-24"
    >
      <Container className="relative space-y-12">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((s, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <FadeIn key={s.num} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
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
      </Container>
    </section>
  );
}
