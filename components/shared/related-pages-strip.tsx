"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  ClipboardCheck,
  Compass,
  FileText,
  Globe2,
  Home,
  Layers,
  Mail,
  PlaySquare,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Container } from "@/components/shared/container";
import type { RelatedPagesStripProps } from "@/components/shared/types";
import type { JourneyPageKey } from "@/data";
import { useJourneyPagesQuery } from "@/modules/marketing/hooks";
import { APP_ROUTES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

const pageIcons: Record<JourneyPageKey, typeof Layers> = {
  home: Home,
  about: UserCheck,
  services: Layers,
  professions: Briefcase,
  destinations: Globe2,
  videos: PlaySquare,
  documents: ClipboardCheck,
  cvGuide: FileText,
  assessment: Compass,
  contact: Mail,
  legal: ShieldCheck,
};

const toneIconClasses = {
  primary: "bg-secondary text-primary",
  accent: "bg-accent/12 text-accent",
  teal: "bg-brand-teal-soft text-brand-teal",
  gold: "bg-brand-gold-soft text-brand-gold",
  violet: "bg-brand-violet-soft text-brand-violet",
} as const;

export function RelatedPagesStrip({
  routes,
  title,
  titleBn,
  showHomeLink = true,
}: RelatedPagesStripProps) {
  const { isBn, t, localize } = useI18n();
  const { data: journeyPages } = useJourneyPagesQuery();
  const heading = title
    ? isBn && titleBn
      ? titleBn
      : title
    : t("common.continueExploring");

  return (
    <section className="bg-muted/40 py-12 sm:py-14">
      <Container className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-foreground sm:text-xl">
            {heading}
          </h2>
          {showHomeLink && (
            <Link
              href={APP_ROUTES.home}
              className="inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              <Home className="h-3.5 w-3.5 text-primary" />
              {t("common.backHome")}
            </Link>
          )}
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((key) => {
            const page = journeyPages[key];
            if (!page) return null;
            const Icon = pageIcons[key];
            const pageRecord = page as unknown as Record<string, unknown>;
            return (
              <Link
                key={key}
                href={page.href}
                className="group flex items-center justify-between gap-3 rounded-2xl bg-card p-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneIconClasses[page.tone]}`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                      {localize(pageRecord, "title")}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {localize(pageRecord, "subtitle")}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
