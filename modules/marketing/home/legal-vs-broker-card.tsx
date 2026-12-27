"use client";

import { CheckCircle2, ShieldAlert, ShieldCheck, XCircle } from "lucide-react";
import { useCostComparisonQuery } from "@/modules/marketing/hooks";
import { SavingsCalculatorCard } from "@/modules/marketing/home/savings-calculator-card";
import { useLocale } from "@/providers/locale-provider";
import { BdFlagBackdrop, SectionHeader } from "@/components/shared";

export function LegalVsBrokerCard() {
  const { locale } = useLocale();
  const { data: t } = useCostComparisonQuery(locale);

  return (
    <section className="space-y-8 pt-6">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {/* Broker Route */}
        <div className="rounded-3xl bg-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <h3 className="type-card text-foreground">{t.brokerTitle}</h3>
            </div>
            <span className="rounded-full bg-accent/12 px-3 py-1 text-[11px] font-bold text-accent">
              {t.brokerBadge}
            </span>
          </div>

          <ul className="space-y-3">
            {t.brokerPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-2xl bg-muted/50 px-4 py-3 text-sm text-foreground"
              >
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Direct Route */}
        <div className="relative overflow-hidden rounded-3xl bg-secondary/70 p-6 sm:p-8 space-y-5">
          <BdFlagBackdrop variant="card" pattern="sunburst" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="type-card text-foreground">{t.legalTitle}</h3>
            </div>
            <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground">
              {t.legalBadge}
            </span>
          </div>

          <ul className="relative z-10 space-y-3">
            {t.legalPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-2xl bg-card/90 px-4 py-3 text-sm font-medium text-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SavingsCalculatorCard />
    </section>
  );
}
