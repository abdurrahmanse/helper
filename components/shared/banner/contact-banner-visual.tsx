"use client";

import Image from "next/image";
import { FounderAvatarBadge } from "@/components/atoms";
import { APP_IMAGES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

export function ContactBannerVisual() {
  const { t } = useI18n();

  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-card">
      <Image
        src={APP_IMAGES.heroGlobalRoutes}
        alt="HELPER Bangladesh to Worldwide desk"
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover"
      />
      <FounderAvatarBadge
        name={t("common.founderName")}
        subtitle={t("common.founderDesk")}
        trailing={
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal" />
        }
        className="absolute inset-x-4 bottom-4 rounded-2xl bg-card/95 p-3.5 backdrop-blur-md"
      />
    </div>
  );
}
