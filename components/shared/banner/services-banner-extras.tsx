"use client";

import { FileCheck2, ShieldCheck, Stamp } from "lucide-react";

export function ServicesBannerExtras({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-2.5 pt-2 sm:gap-3">
      <div className="rounded-2xl bg-card p-3 sm:p-3.5">
        <FileCheck2 className="h-4.5 w-4.5 text-brand-teal" />
        <p className="mt-2 font-display text-xl font-extrabold text-brand-teal">
          {isBn ? "৬টি" : "6"}
        </p>
        <p className="text-[11px] font-medium text-muted-foreground">
          {isBn ? "সার্ভিস ট্র্যাক" : "Service Tracks"}
        </p>
      </div>
      <div className="rounded-2xl bg-card p-3 sm:p-3.5">
        <ShieldCheck className="h-4.5 w-4.5 text-primary" />
        <p className="mt-2 font-display text-xl font-extrabold text-primary">
          {isBn ? "১০০%" : "100%"}
        </p>
        <p className="text-[11px] font-medium text-muted-foreground">
          {isBn ? "লিগ্যাল প্রসেস" : "Legal Process"}
        </p>
      </div>
      <div className="rounded-2xl bg-card p-3 sm:p-3.5">
        <Stamp className="h-4.5 w-4.5 text-accent" />
        <p className="mt-2 font-display text-xl font-extrabold text-accent">
          {isBn ? "০৳" : "$0"}
        </p>
        <p className="text-[11px] font-medium text-muted-foreground">
          {isBn ? "দালাল ফি" : "Broker Fees"}
        </p>
      </div>
    </div>
  );
}
