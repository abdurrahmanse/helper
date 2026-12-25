"use client";

import { MapPin } from "lucide-react";

export function DestinationsBannerExtras({ isBn }: { isBn: boolean }) {
  const regions = [
    { label: isBn ? "ইউরোপ" : "Europe", color: "bg-primary/10 text-primary" },
    { label: isBn ? "মধ্যপ্রাচ্য" : "Middle East", color: "bg-accent/10 text-accent" },
    { label: isBn ? "উত্তর আমেরিকা" : "North America", color: "bg-brand-teal-soft text-brand-teal" },
    { label: isBn ? "এশিয়া-প্যাসিফিক" : "Asia-Pacific", color: "bg-brand-gold/10 text-brand-gold" },
    { label: isBn ? "+ যেকোনো দেশ" : "+ Any Country", color: "bg-brand-violet/10 text-brand-violet" },
  ];

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {regions.map((r) => (
        <span
          key={r.label}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${r.color}`}
        >
          <MapPin className="h-3 w-3" />
          {r.label}
        </span>
      ))}
    </div>
  );
}
