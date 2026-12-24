"use client";

import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { VisualFrame } from "@/components/shared/visual-frame";
import { Badge } from "@/components/ui/badge";

export function ServiceDetailHeader({
  service,
  isBn,
}: {
  service: ServiceItem;
  isBn: boolean;
}) {
  return (
    <div className="space-y-6">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {isBn ? "সব সার্ভিসে ফিরে যান" : "Back to All Services"}
      </Link>

      <div className="relative overflow-hidden rounded-3xl bg-card p-6 sm:p-8">
        <BdFlagBackdrop variant="card" pattern="horizon" />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="capitalize">
                {service.category}
              </Badge>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                {service.turnaround}
              </span>
            </div>
            <h1 className="type-hero text-foreground">
              {isBn && service.titleBn ? service.titleBn : service.title}
            </h1>
            <p className="type-lead">
              {isBn && service.summaryBn ? service.summaryBn : service.summary}
            </p>
          </div>

          <div className="lg:col-span-5">
            <VisualFrame
              src={service.image}
              alt={service.title}
              aspect="video"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
