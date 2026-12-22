"use client";

import Link from "next/link";
import { ArrowUpRight, Clock, ShieldCheck, Users } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { Button } from "@/components/ui/button";

export function ServiceOverviewCard({
  service,
  isBn,
}: {
  service: ServiceItem;
  isBn: boolean;
}) {
  return (
    <aside className="lg:col-span-5">
      <div className="sticky top-24 rounded-3xl border border-border bg-card p-6 shadow-sm space-y-5">
        <h3 className="font-display text-lg font-bold text-foreground">
          {isBn ? "সংক্ষিপ্ত তথ্য" : "Quick Overview"}
        </h3>

        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-3.5">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-foreground">
                {isBn ? "কাদের জন্য প্রযোজ্য" : "Best For"}
              </p>
              <p className="mt-0.5 text-muted-foreground">{service.audience}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl bg-muted/50 p-3.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-foreground">
                {isBn ? "আনুমানিক সময়" : "Typical Timeline"}
              </p>
              <p className="mt-0.5 text-muted-foreground">
                {service.turnaround}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl bg-secondary/60 p-3.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="leading-relaxed text-muted-foreground">
              {isBn
                ? "এটি সম্পূর্ণ স্বাধীন ক্যারিয়ার গাইডেন্স—HELPER কোনো রিক্রুটিং এজেন্সি নয়।"
                : "Independent career guidance only — HELPER is not a recruitment agency."}
            </p>
          </div>
        </div>

        <Button asChild size="lg" className="w-full rounded-full">
          <Link href="/contact">
            {isBn ? "এই সার্ভিস সম্পর্কে জানতে চান" : "Ask About This Service"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </aside>
  );
}
