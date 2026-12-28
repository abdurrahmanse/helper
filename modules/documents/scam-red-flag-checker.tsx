"use client";

import * as React from "react";
import {
  useScamChecksQuery,
  useSubmitScamCheckMutation,
} from "@/modules/documents/hooks";
import { ScamRiskPanel } from "@/modules/documents/scam-risk-panel";
import { useI18n } from "@/providers/locale-provider";
import { buildWhatsAppUrl } from "@/lib/links";
import { SectionHeader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToolsUiCopyQuery } from "@/modules/marketing/hooks";

export function ScamRedFlagChecker() {
  const { locale, isBn } = useI18n();
  const { data: uiCopy } = useToolsUiCopyQuery(locale);
  const copy = uiCopy.scamChecker;
  const { data: flags = [] } = useScamChecksQuery();
  const submitAudit = useSubmitScamCheckMutation();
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
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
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

        <div className="space-y-3 lg:col-span-5">
          <ScamRiskPanel count={count} waHref={waHref} isBn={isBn} />
          {count > 0 && (
            <Button
              type="button"
              variant="outline"
              className="w-full rounded-full"
              disabled={submitAudit.isPending}
              onClick={() =>
                submitAudit.mutate({
                  flagIds: selected,
                  riskLevel: count >= 3 ? "high" : count === 2 ? "medium" : "low",
                  locale,
                })
              }
            >
              {isBn ? "অডিট রিপোর্ট সেভ করুন" : "Save Scam Audit Report"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
