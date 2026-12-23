"use client";

import * as React from "react";
import { Compass, ExternalLink, FileCheck2, Timer } from "lucide-react";
import {
  finderRegions,
  finderRoles,
  pathwaySnapshots,
  roleFocusBadges,
} from "@/data/pathways-finder";
import { useMounted } from "@/hooks";
import { useAppPreferencesStore } from "@/stores";
import { useLocale } from "@/providers/locale-provider";
import {
  ActionButton,
  FilterPills,
  IconBox,
  Section,
  SectionHeader,
} from "@/components/shared";

export function QuickPathwayFinder() {
  const mounted = useMounted();
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const storedRole = useAppPreferencesStore((s) => s.finderRole);
  const storedRegion = useAppPreferencesStore((s) => s.finderRegion);
  const setRole = useAppPreferencesStore((s) => s.setFinderRole);
  const setRegion = useAppPreferencesStore((s) => s.setFinderRegion);

  const role = mounted ? storedRole : "doctor";
  const region = mounted ? storedRegion : "uk";

  const snapshot = pathwaySnapshots[region];
  const roleFocus = roleFocusBadges[role][locale];
  const roleOptions = React.useMemo(
    () => finderRoles.map((r) => ({ value: r.value, label: isBn ? r.bn : r.en })),
    [isBn]
  );
  const regionOptions = React.useMemo(
    () => finderRegions.map((r) => ({ value: r.value, label: isBn ? r.bn : r.en })),
    [isBn]
  );

  return (
    <Section tone="muted" spacing="md" containerClassName="space-y-8">
      <SectionHeader
        eyebrow={isBn ? "কুইক গাইড" : "Quick Finder"}
        title={isBn ? "১ ক্লিকে আপনার গন্তব্য ও ভিসা পথ দেখুন" : "Preview Your Visa & Portal in 1 Click"}
        description={
          isBn
            ? "পেশা এবং দেশ সিলেক্ট করলেই মূল যোগ্যতা ও অফিশিয়াল পোর্টাল দেখাবে।"
            : "Pick your profession and country to see the core visa path and official portal."
        }
      />

      <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-sm lg:grid-cols-12 sm:p-8">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {isBn ? "১. আপনার পেশা বেছে নিন" : "1. Select Profession"}
            </p>
            <FilterPills options={roleOptions} value={role} onChange={setRole} />
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {isBn ? "২. পছন্দের দেশ বেছে নিন" : "2. Select Destination"}
            </p>
            <FilterPills
              options={regionOptions}
              value={region}
              onChange={setRegion}
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-primary/20 bg-secondary/45 p-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <IconBox variant="primary" size="sm">
                <Compass className="h-4 w-4" />
              </IconBox>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {isBn ? "প্রধান ভিসা পথ" : "Primary Visa Route"}
                </p>
                <p className="text-sm font-bold text-foreground">
                  {snapshot.visa[locale]}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-primary/15 bg-card/85 px-3 py-2 text-[11px] font-semibold text-primary">
              {roleFocus}
            </div>

            <div className="space-y-2 text-xs text-muted-foreground">
              <p className="flex items-start gap-2">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{snapshot.requirement[locale]}</span>
              </p>
              <p className="flex items-center gap-2">
                <Timer className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  {isBn ? "আনুমানিক সময়:" : "Typical timeline:"}{" "}
                  <strong className="text-foreground">
                    {snapshot.timeline[locale]}
                  </strong>
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
            <ActionButton
              href={snapshot.portalUrl}
              external
              size="sm"
              className="flex-1"
            >
              {snapshot.portal}
              <ExternalLink className="h-3.5 w-3.5" />
            </ActionButton>
            <ActionButton href="/contact" variant="outline" size="sm" showArrow>
              {isBn ? "গাইডেন্স নিন" : "Get Guidance"}
            </ActionButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
