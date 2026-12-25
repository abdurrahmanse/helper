"use client";

import { MapPin } from "lucide-react";
import { StatusPill, type AtomTone } from "@/components/atoms";

export function DestinationsBannerExtras({ isBn }: { isBn: boolean }) {
  const regions: { label: string; tone: AtomTone }[] = [
    { label: isBn ? "ইউরোপ" : "Europe", tone: "primary" },
    { label: isBn ? "মধ্যপ্রাচ্য" : "Middle East", tone: "accent" },
    { label: isBn ? "উত্তর আমেরিকা" : "North America", tone: "teal" },
    { label: isBn ? "এশিয়া-প্যাসিফিক" : "Asia-Pacific", tone: "gold" },
    { label: isBn ? "+ যেকোনো দেশ" : "+ Any Country", tone: "violet" },
  ];

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {regions.map((r) => (
        <StatusPill key={r.label} tone={r.tone} icon={<MapPin className="h-3 w-3" />}>
          {r.label}
        </StatusPill>
      ))}
    </div>
  );
}
