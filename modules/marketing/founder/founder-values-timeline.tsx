"use client";

import * as React from "react";
import { CheckCircle2, HeartHandshake, KeyRound } from "lucide-react";
import { useFounderProfileQuery } from "@/modules/marketing/hooks";
import { FounderPromiseBanner } from "@/modules/marketing/founder/founder-promise-banner";
import { PrinciplePreviewPanel } from "@/modules/marketing/founder/principle-preview-panel";
import { useLocale } from "@/providers/locale-provider";
import { Section, SectionHeader } from "@/components/shared";
import { useFounderVisualsQuery } from "@/modules/marketing/page-config-hooks";

const principleIconMap = {
  verify: CheckCircle2,
  control: KeyRound,
  support: HeartHandshake,
} as const;

export function FounderValuesTimeline() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: profile } = useFounderProfileQuery(locale);
  const { data: visuals } = useFounderVisualsQuery();
  const founderPrincipleVisuals = visuals.principleVisuals;
  const t = profile.principles;
  const activeItem = t.items[activeIdx] ?? t.items[0];
  const activeVisual =
    founderPrincipleVisuals[activeIdx % founderPrincipleVisuals.length];

  return (
    <Section tone="muted" spacing="lg" containerClassName="space-y-12">
      <SectionHeader eyebrow={t.eyebrow} title={t.title} align="center" />

      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          {t.items.map((item, idx) => {
            const visual =
              founderPrincipleVisuals[idx % founderPrincipleVisuals.length];
            const Icon = principleIconMap[visual.iconKey];
            const isActive = idx === activeIdx;

            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex flex-1 items-start gap-4 rounded-3xl p-5 text-left transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "bg-card ring-1 ring-primary/35"
                    : "bg-card/65 hover:bg-card"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${visual.color}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-accent">
                      {item.num}
                    </span>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <PrinciplePreviewPanel
          activeKey={activeIdx}
          image={activeVisual.image}
          num={activeItem.num}
          title={activeItem.title}
          text={activeItem.text}
        />
      </div>

      <FounderPromiseBanner
        title={t.promiseTitle}
        text={t.promiseText}
        isBn={isBn}
      />
    </Section>
  );
}
