"use client";

import { MapPin } from "lucide-react";
import { StatusPill, type AtomTone } from "@/components/atoms";
import { useI18n } from "@/providers/locale-provider";
import type { DictionaryKey } from "@/i18n";

const regionChips: { key: DictionaryKey; tone: AtomTone }[] = [
  { key: "banners.destinations.europe", tone: "primary" },
  { key: "banners.destinations.middleEast", tone: "accent" },
  { key: "banners.destinations.northAmerica", tone: "teal" },
  { key: "banners.destinations.asiaPacific", tone: "gold" },
  { key: "banners.destinations.anyCountry", tone: "violet" },
];

export function DestinationsBannerExtras() {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {regionChips.map((r) => (
        <StatusPill key={r.key} tone={r.tone} icon={<MapPin className="h-3 w-3" />}>
          {t(r.key)}
        </StatusPill>
      ))}
    </div>
  );
}
