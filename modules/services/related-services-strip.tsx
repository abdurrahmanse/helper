"use client";

import Link from "next/link";
import type { ServiceItem } from "@/modules/services/types";
import { Badge } from "@/components/ui/badge";

export function RelatedServicesStrip({
  items,
  isBn,
}: {
  items: ServiceItem[];
  isBn: boolean;
}) {
  return (
    <div className="space-y-5">
      <h2 className="font-display text-lg font-bold text-foreground">
        {isBn ? "অন্যান্য সার্ভিসসমূহ" : "Explore Other Services"}
      </h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/services/${item.id}`}
            className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
          >
            <Badge variant="secondary" className="capitalize text-[10px]">
              {item.category}
            </Badge>
            <h3 className="mt-2 text-sm font-bold text-foreground group-hover:text-accent transition-colors">
              {isBn && item.titleBn ? item.titleBn : item.title}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {item.turnaround}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
