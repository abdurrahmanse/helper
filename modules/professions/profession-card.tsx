"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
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
import { cn } from "@/lib/utils";
import { professionsPageData } from "@/data";

const sectorVisuals: Record<
  ProfessionPathway["sector"],
  { image: string; icon: typeof Stethoscope; badgeBg: string; accent: string }
> = {
  healthcare: {
    image: "/images/visual-healthcare.svg",
    icon: Stethoscope,
    badgeBg: "bg-brand-teal text-white",
    accent: "text-emerald-300",
  },
  engineering: {
    image: "/images/engineering-tech.jpg",
    icon: HardHat,
    badgeBg: "bg-accent text-white",
    accent: "text-amber-300",
  },
  technology: {
    image: "/images/visual-engineering-tech.svg",
    icon: Cpu,
    badgeBg: "bg-primary text-primary-foreground",
    accent: "text-sky-300",
  },
  hospitality: {
    image: "/images/country-gulf-canada.jpg",
    icon: UtensilsCrossed,
    badgeBg: "bg-brand-gold text-white",
    accent: "text-amber-200",
  },
  trades: {
    image: "/images/visual-cv-passport.svg",
    icon: Wrench,
    badgeBg: "bg-accent text-white",
    accent: "text-orange-300",
  },
};

export function ProfessionCard({
  item,
  featured = false,
}: {
  item: ProfessionPathway;
  featured?: boolean;
}) {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const visual = sectorVisuals[item.sector];
  const SectorIcon = visual.icon;
  const demandLabel = professionsPageData.labels.demand[item.demandLevel];
  const primaryLicense = item.keyExamsOrLicenses[0];
  const title = isBn && item.titleBn ? item.titleBn : item.title;

  return (
    <Link
      href="/contact"
      className={cn(
        "group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl border border-border bg-[#0D1117] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/50 hover:shadow-2xl",
        featured ? "min-h-96" : "min-h-84"
      )}
    >
      {/* Full-bleed editorial portrait visual */}
      <Image
        src={visual.image}
        alt={title}
        fill
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 50vw"
            : "(max-width: 768px) 100vw, 33vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#080D16]/95 via-[#080D16]/45 to-[#080D16]/15" />

      {/* Top pills */}
      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold capitalize shadow-md ${visual.badgeBg}`}
        >
          <SectorIcon className="h-3.5 w-3.5" />
          {item.sector}
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {isBn ? demandLabel.bn : demandLabel.en}
        </span>
      </div>

      {/* Bottom full-bleed content */}
      <div className="relative z-10 space-y-3.5 p-5 sm:p-6">
        <h3
          className={cn(
            "font-display font-bold leading-snug text-white transition-colors group-hover:text-emerald-200",
            featured ? "text-xl sm:text-2xl" : "text-lg"
          )}
        >
          {title}
        </h3>

        {primaryLicense && (
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
            <Award className={`h-3.5 w-3.5 shrink-0 ${visual.accent}`} />
            <span className="truncate">{primaryLicense}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-3.5">
          <div className="flex items-center gap-3 text-[11px] font-medium text-white/85">
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="h-3.5 w-3.5 text-amber-300" />~
              {item.typicalTimelineMonths}{" "}
              {isBn
                ? professionsPageData.labels.months.bn
                : professionsPageData.labels.months.en}
            </span>
            <span className="inline-flex items-center gap-1">
              <Globe2 className="h-3.5 w-3.5 text-emerald-300" />
              {isBn
                ? professionsPageData.labels.worldwide.bn
                : professionsPageData.labels.worldwide.en}
            </span>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D1117] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-teal group-hover:text-white">
            <ArrowUpRight className="h-4.5 w-4.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
