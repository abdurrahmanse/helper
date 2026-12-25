"use client";

import { Globe2, ShieldCheck } from "lucide-react";

export function DefaultBannerExtras({ isBn }: { isBn: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3 py-1 text-xs font-semibold text-brand-teal">
        <ShieldCheck className="h-3.5 w-3.5" />
        {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "Legal & Low-Cost"}
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
        <Globe2 className="h-3.5 w-3.5" />
        {isBn ? "দালাল ছাড়াই আবেদন" : "Broker-Free"}
      </span>
    </div>
  );
}
