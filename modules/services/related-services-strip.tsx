"use client";

import { Sparkles } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { ServiceCard } from "@/modules/services/service-card";

export function RelatedServicesStrip({
  items,
  isBn,
}: {
  items: ServiceItem[];
  isBn: boolean;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-accent" />
        <h2 className="font-display text-xl font-bold text-foreground">
          {isBn ? "অন্যান্য সার্ভিসসমূহ" : "Explore Other Services"}
        </h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ServiceCard key={item.id} service={item} />
        ))}
      </div>
    </div>
  );
}
