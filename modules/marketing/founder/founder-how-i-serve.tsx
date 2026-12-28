"use client";

import { FileCheck2, Globe2, PlaySquare, ShieldCheck } from "lucide-react";
import { MediaPosterCard } from "@/components/cards";
import { useFounderProfileQuery } from "@/modules/marketing/hooks";
import { useLocale } from "@/providers/locale-provider";
import { Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";
import { useFounderVisualsQuery } from "@/modules/marketing/page-config-hooks";
import { cn } from "@/lib/utils";

const serviceIconMap = {
  videos: PlaySquare,
  services: FileCheck2,
  destinations: Globe2,
  contact: ShieldCheck,
} as const;

export function FounderHowIServe() {
  const { locale } = useLocale();
  const { data: profile } = useFounderProfileQuery(locale);
  const { data: visuals } = useFounderVisualsQuery();
  const founderServiceCardVisuals = visuals.serviceCardVisuals;
  const t = profile.howIServe;

  return (
    <Section tone="default" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {t.items.map((item, idx) => {
          const visual =
            founderServiceCardVisuals[idx % founderServiceCardVisuals.length];
          const Icon = serviceIconMap[visual.iconKey];
          const stepNum = String(idx + 1).padStart(2, "0");

          return (
            <FadeIn key={item.title} delay={idx * 0.06} className={visual.span}>
              <MediaPosterCard
                href={visual.href}
                imageSrc={visual.image}
                imageAlt={item.title}
                imageSizes="(max-width: 1024px) 100vw, 50vw"
                title={item.title}
                subtitle={item.text}
                minHeightClassName="min-h-72 sm:min-h-80"
                overlayClassName="bg-black/50"
                topLeft={
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-2xl",
                      visual.badgeClass
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                }
                topRight={
                  <span className="rounded-full bg-black/55 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-md">
                    {stepNum}
                  </span>
                }
              />
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
