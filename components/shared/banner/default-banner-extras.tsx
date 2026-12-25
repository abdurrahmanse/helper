"use client";

import { Globe2, ShieldCheck } from "lucide-react";
import { StatusPill } from "@/components/atoms";

export function DefaultBannerExtras({ isBn }: { isBn: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <StatusPill tone="teal" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
        {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "Legal & Low-Cost"}
      </StatusPill>
      <StatusPill tone="accent" icon={<Globe2 className="h-3.5 w-3.5" />}>
        {isBn ? "দালাল ছাড়াই আবেদন" : "Broker-Free"}
      </StatusPill>
    </div>
  );
}
