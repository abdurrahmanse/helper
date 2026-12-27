"use client";

import { Globe2, ShieldCheck } from "lucide-react";
import { StatusPill } from "@/components/atoms";
import { useI18n } from "@/providers/locale-provider";

export function DefaultBannerExtras() {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <StatusPill tone="teal" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
        {t("common.legalLowCost")}
      </StatusPill>
      <StatusPill tone="accent" icon={<Globe2 className="h-3.5 w-3.5" />}>
        {t("common.brokerFree")}
      </StatusPill>
    </div>
  );
}
