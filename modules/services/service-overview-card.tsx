"use client";

import * as React from "react";
import { Check, Clock, Share2, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import type { ServiceItem } from "@/modules/services/types";
import { useCopyToClipboard } from "@/hooks";
import { ActionButton } from "@/components/shared";
import { Button } from "@/components/ui/button";

export function ServiceOverviewCard({
  service,
  isBn,
}: {
  service: ServiceItem;
  isBn: boolean;
}) {
  const [, copy] = useCopyToClipboard();
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    const ok = await copy(window.location.href);
    if (ok) {
      setCopied(true);
      toast.success(
        isBn ? "সার্ভিস লিংক কপি হয়েছে!" : "Service link copied to share!"
      );
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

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

        <div className="space-y-2.5">
          <ActionButton href="/contact" size="lg" className="w-full" showArrow>
            {isBn ? "এই সার্ভিস সম্পর্কে জানতে চান" : "Ask About This Service"}
          </ActionButton>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="w-full rounded-full"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Share2 className="h-3.5 w-3.5" />
            )}
            {isBn ? "লিংক শেয়ার করুন" : "Copy Share Link"}
          </Button>
        </div>
      </div>
    </aside>
  );
}
