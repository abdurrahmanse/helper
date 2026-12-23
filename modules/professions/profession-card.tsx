"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Cpu,
  Globe2,
  HardHat,
  Stethoscope,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import type { ProfessionPathway } from "@/modules/professions/types";
import { useLocale } from "@/providers/locale-provider";
import { professionsPageData } from "@/data";

const sectorVisuals: Record<
  ProfessionPathway["sector"],
  { image: string; icon: typeof Stethoscope; accent: string }
> = {
  healthcare: {
    image: "/images/visual-healthcare.svg",
    icon: Stethoscope,
    accent: "text-brand-teal",
  },
  engineering: {
    image: "/images/engineering-tech.jpg",
    icon: HardHat,
    accent: "text-accent",
  },
  technology: {
    image: "/images/visual-engineering-tech.svg",
    icon: Cpu,
    accent: "text-primary",
  },
  hospitality: {
    image: "/images/country-gulf-canada.jpg",
    icon: UtensilsCrossed,
    accent: "text-brand-gold",
  },
  trades: {
    image: "/images/visual-cv-passport.svg",
    icon: Wrench,
    accent: "text-accent",
  },
};

export function ProfessionCard({ item }: { item: ProfessionPathway }) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const visual = sectorVisuals[item.sector];
  const SectorIcon = visual.icon;
  const demandLabel = professionsPageData.labels.demand[item.demandLevel];
  const primaryLicense = item.keyExamsOrLicenses[0];

  return (
    <Link
      href="/contact"
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/40 hover:shadow-xl"
    >
      {/* Full-bleed visual poster */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
        <Image
          src={visual.image}
          alt={isBn && item.titleBn ? item.titleBn : item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />

        {/* Sector icon pill */}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold capitalize text-foreground shadow-sm backdrop-blur-md">
          <SectorIcon className={`h-3.5 w-3.5 ${visual.accent}`} />
          {item.sector}
        </span>

        {/* Demand pill */}
        <span className="absolute right-3.5 top-3.5 rounded-full bg-brand-teal px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
          {isBn ? demandLabel.bn : demandLabel.en}
        </span>

        {/* Compact visual stats overlaid at bottom of image */}
        <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <CalendarClock className="h-3 w-3 text-brand-gold" />~
              {item.typicalTimelineMonths}{" "}
              {isBn
                ? professionsPageData.labels.months.bn
                : professionsPageData.labels.months.en}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <Globe2 className="h-3 w-3 text-emerald-300" />
              {isBn
                ? professionsPageData.labels.worldwide.bn
                : professionsPageData.labels.worldwide.en}
            </span>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Ultra-minimal card body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <h3 className="font-display text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
          {isBn && item.titleBn ? item.titleBn : item.title}
        </h3>

        <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3">
          {primaryLicense && (
            <span className="truncate rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground">
              {primaryLicense}
            </span>
          )}
          <span className="shrink-0 text-xs font-semibold text-brand-teal">
            {isBn
              ? professionsPageData.labels.askGuide.bn
              : professionsPageData.labels.askGuide.en}{" "}
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
