"use client";

import { ArrowRight, Play } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import { useDestinationsPageConfigQuery } from "@/modules/marketing/page-config-hooks";
import { WorldwideStepTiles } from "@/modules/destinations/worldwide-step-tiles";
import { WorldwideVisualPanel } from "@/modules/destinations/worldwide-visual-panel";
import { ActionButton, BdFlagBackdrop, BdFlagIcon } from "@/components/shared";

export function WorldwideGuidanceBanner() {
  const { isBn } = useLocale();
  const { data: destConfig } = useDestinationsPageConfigQuery();
  const { worldwideHero } = destConfig.pageData;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-card">
      <BdFlagBackdrop variant="card" pattern="rivers" />
      <div className="relative z-10 grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
        <div className="space-y-6 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-teal-soft px-3.5 py-1.5 text-[13px] font-semibold text-brand-teal sm:text-sm">
            <BdFlagIcon className="h-3 w-4.5" />
            {isBn ? worldwideHero.badge.bn : worldwideHero.badge.en}
          </span>

          <div className="space-y-2.5">
            <h2 className="type-section text-foreground">
              {isBn ? worldwideHero.title.bn : worldwideHero.title.en}
            </h2>
            <p className="type-body max-w-xl">
              {isBn ? worldwideHero.subtitle.bn : worldwideHero.subtitle.en}
            </p>
          </div>

          <WorldwideStepTiles steps={worldwideHero.steps} isBn={isBn} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ActionButton href="/contact" variant="accent" size="default">
              {isBn
                ? worldwideHero.ctaPrimary.bn
                : worldwideHero.ctaPrimary.en}
              <ArrowRight className="h-4 w-4" />
            </ActionButton>
            <ActionButton href="/videos" variant="outline" size="default">
              <Play className="h-3.5 w-3.5" />
              {isBn
                ? worldwideHero.ctaSecondary.bn
                : worldwideHero.ctaSecondary.en}
            </ActionButton>
          </div>
        </div>

        <WorldwideVisualPanel isBn={isBn} />
      </div>
    </section>
  );
}
