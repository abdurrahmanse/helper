"use client";

import { FileCheck2, ShieldCheck, Stamp } from "lucide-react";
import { StatTile } from "@/components/atoms";
import { useI18n } from "@/providers/locale-provider";

export function ServicesBannerExtras() {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 gap-2.5 pt-2 xs:grid-cols-3 sm:gap-3">
      <StatTile
        value={t("banners.services.tracksValue")}
        label={t("banners.services.tracksLabel")}
        icon={<FileCheck2 className="h-4 w-4" />}
        iconClassName="bg-brand-teal-soft text-brand-teal"
        valueClassName="text-brand-teal"
      />
      <StatTile
        value={t("banners.services.legalValue")}
        label={t("banners.services.legalLabel")}
        icon={<ShieldCheck className="h-4 w-4" />}
        iconClassName="bg-secondary text-primary"
        valueClassName="text-primary"
      />
      <StatTile
        value={t("banners.services.feeValue")}
        label={t("banners.services.feeLabel")}
        icon={<Stamp className="h-4 w-4" />}
        iconClassName="bg-accent/12 text-accent"
        valueClassName="text-accent"
      />
    </div>
  );
}
