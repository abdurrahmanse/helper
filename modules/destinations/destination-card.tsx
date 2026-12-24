"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Timer } from "lucide-react";
import type { DestinationCorridor } from "@/modules/destinations/types";
import { destinationsPageData } from "@/data";
import { cn } from "@/lib/utils";

const corridorImages: Record<string, string> = {
  uk: "/images/country-uk-europe.jpg",
  germany: "/images/visual-europe-uk.svg",
  uae: "/images/country-gulf-canada.jpg",
  saudi: "/images/visual-gulf-canada.svg",
  canada: "/images/country-gulf-canada.jpg",
  japan: "/images/visual-engineering-tech.svg",
};

interface DestinationCardProps {
  item: DestinationCorridor;
  isBn: boolean;
  isHeroWide?: boolean;
}

export function DestinationCard({
  item,
  isBn,
  isHeroWide = false,
}: DestinationCardProps) {
  const { cardLabels } = destinationsPageData;

  return (
    <Link
      href="/contact"
      className={cn(
        "group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-[#0D1117] transition-transform duration-300 hover:-translate-y-1",
        isHeroWide ? "min-h-88 sm:min-h-96" : "min-h-76"
      )}
    >
      <Image
        src={corridorImages[item.id] ?? "/images/visual-europe-uk.svg"}
        alt={`${item.country} career corridor`}
        fill
        sizes={
          isHeroWide
            ? "(max-width: 1024px) 100vw, 50vw"
            : "(max-width: 768px) 100vw, 25vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur-md">
          <MapPin className="h-3 w-3 text-accent" />
          {item.region}
        </span>
        <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-md">
          {item.flagCode}
        </span>
      </div>

      <div className="relative z-10 space-y-3 p-5">
        <div>
          <h3 className="type-card text-white transition-colors group-hover:text-amber-200">
            {isBn && item.countryBn ? item.countryBn : item.country}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
            {isBn && item.visaProgramBn ? item.visaProgramBn : item.visaProgram}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-1.5 overflow-hidden">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
              <Timer className="h-3 w-3 text-emerald-300" />~
              {item.processingWeeks}{" "}
              {isBn ? cardLabels.weeks.bn : cardLabels.weeks.en}
            </span>
            {item.topRoles[0] && (
              <span className="truncate rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
                {item.topRoles[0]}
              </span>
            )}
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0D1117] transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
