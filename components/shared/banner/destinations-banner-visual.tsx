"use client";

import Image from "next/image";
import { Globe2, ShieldCheck } from "lucide-react";
import { APP_IMAGES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

export function DestinationsBannerVisual() {
  const { t } = useI18n();

  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]">
      <Image
        src={APP_IMAGES.countryUkEurope}
        alt="Worldwide open career destinations"
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 48vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-brand-teal px-3.5 py-1.5 text-xs font-bold text-white">
        <Globe2 className="h-4 w-4" />
        {t("banners.destinations.worldwideBadge")}
      </div>
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0D1117]/85 px-4 py-3 text-white backdrop-blur-md">
        <span className="inline-flex items-center gap-2 text-xs font-bold">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          {t("banners.destinations.legalLowCost")}
        </span>
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
          {t("banners.destinations.directGuide")}
        </span>
      </div>
    </div>
  );
}
