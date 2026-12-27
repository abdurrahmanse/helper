"use client";

import { FileCheck2, ShieldCheck, Stamp } from "lucide-react";
import { StatTile } from "@/components/atoms";

export function ServicesBannerExtras({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-2.5 pt-2 xs:grid-cols-3 sm:gap-3">
      <StatTile
        value={isBn ? "৬টি" : "6"}
        label={isBn ? "সার্ভিস ট্র্যাক" : "Service Tracks"}
        icon={<FileCheck2 className="h-4 w-4" />}
        iconClassName="bg-brand-teal/10 text-brand-teal"
        valueClassName="text-brand-teal"
      />
      <StatTile
        value={isBn ? "১০০%" : "100%"}
        label={isBn ? "লিগ্যাল প্রসেস" : "Legal Process"}
        icon={<ShieldCheck className="h-4 w-4" />}
        iconClassName="bg-primary/10 text-primary"
        valueClassName="text-primary"
      />
      <StatTile
        value={isBn ? "০৳" : "$0"}
        label={isBn ? "দালাল ফি" : "Broker Fees"}
        icon={<Stamp className="h-4 w-4" />}
        iconClassName="bg-accent/10 text-accent"
        valueClassName="text-accent"
      />
    </div>
  );
}
