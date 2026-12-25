"use client";

import * as React from "react";
import { useScamChecksQuery } from "@/modules/documents/hooks";
import { ScamRiskPanel } from "@/modules/documents/scam-risk-panel";
import { useLocale } from "@/providers/locale-provider";
import { buildWhatsAppUrl } from "@/lib/links";
import { SectionHeader } from "@/components/shared";
import { Checkbox } from "@/components/ui/checkbox";

export function ScamRedFlagChecker() {
  const { isBn } = useLocale();
  const { data: flags = [] } = useScamChecksQuery();
  const [selected, setSelected] = React.useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = selected.length;
  const waHref = buildWhatsAppUrl(
    `Hello HELPER, I want to verify a foreign job offer (${count} red flags noticed).`
  );

  return (
    <section className="space-y-6 pt-6">
      <SectionHeader
        eyebrow={isBn ? "প্রতারণা যাচাই" : "Scam Check"}
        title={
          isBn
            ? "অফার লেটার ও দালাল সতর্কতা চেকার"
            : "Offer-Letter Red-Flag Checker"
        }
        description={
          isBn
            ? "আপনার প্রাপ্ত অফারে নিচের কোনো লক্ষণ থাকলে টিক দিন।"
            : "Check any warning sign present in your job offer."
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {flags.map((flag) => {
            const checked = selected.includes(flag.id);
            return (
              <label
                key={flag.id}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl p-4 transition-colors ${
                  checked ? "bg-accent/12" : "bg-card hover:bg-muted/60"
                }`}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggle(flag.id)}
                  className="mt-0.5"
                />
                <span className="text-sm font-medium text-foreground">
                  {isBn ? flag.labelBn : flag.label}
                </span>
              </label>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <ScamRiskPanel count={count} waHref={waHref} isBn={isBn} />
        </div>
      </div>
    </section>
  );
}
