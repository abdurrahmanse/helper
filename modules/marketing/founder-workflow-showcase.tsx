"use client";

import Image from "next/image";
import {
  FileCheck2,
  Globe2,
  MessageSquareHeart,
  PlaneTakeoff,
} from "lucide-react";
import { founderProfileData } from "@/data/about-profile";
import { useLocale } from "@/providers/locale-provider";
import { Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";

const stepIcons = [
  { icon: MessageSquareHeart, bg: "bg-primary text-primary-foreground" },
  { icon: FileCheck2, bg: "bg-accent text-white" },
  { icon: Globe2, bg: "bg-brand-gold text-white" },
  { icon: PlaneTakeoff, bg: "bg-brand-teal text-white" },
];

export function FounderWorkflowShowcase() {
  const { locale } = useLocale();
  const t = founderProfileData[locale].workflow;

  return (
    <Section tone="muted" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="center"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step, idx) => {
          const meta = stepIcons[idx % stepIcons.length];
          const Icon = meta.icon;

          return (
            <FadeIn key={step.num} delay={idx * 0.06}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                <div className="relative aspect-16/11 w-full overflow-hidden bg-[#0D1117]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30" />

                  <span
                    className={`absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-2xl shadow-md ${meta.bg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="absolute right-3.5 top-3.5 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-xs font-bold text-white backdrop-blur-md">
                    {step.num}
                  </span>

                  <span className="absolute bottom-3 left-3.5 rounded-full bg-card/95 px-2.5 py-0.5 text-[10px] font-bold text-foreground shadow-sm">
                    {step.tag}
                  </span>
                </div>

                <div className="flex flex-1 items-center p-4">
                  <h3 className="font-display text-base font-bold leading-snug text-foreground">
                    {step.title}
                  </h3>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
