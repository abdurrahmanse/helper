"use client";

import { CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/modules/services/types";

export function ServiceStepsList({
  service,
  isBn,
}: {
  service: ServiceItem;
  isBn: boolean;
}) {
  return (
    <div className="lg:col-span-7 space-y-8">
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-foreground">
          {isBn ? "এই সার্ভিসে যা থাকছে" : "What's Included"}
        </h2>
        <ul className="space-y-3">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm text-foreground"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-foreground">
          {isBn ? "কীভাবে কাজ করে" : "How It Works"}
        </h2>
        <div className="space-y-3">
          {service.steps.map((step, idx) => (
            <div
              key={step}
              className="flex items-start gap-3.5 rounded-2xl border border-border bg-muted/40 p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-primary-foreground">
                0{idx + 1}
              </span>
              <p className="text-sm leading-relaxed text-foreground/90">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
