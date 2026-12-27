"use client";

import * as React from "react";
import { Calculator, PiggyBank, ShieldAlert, ShieldCheck } from "lucide-react";
import { FilterPills } from "@/components/shared/filter-pills";
import { StatTile } from "@/components/atoms";
import { savingsCalculatorRegions } from "@/data";
import { useLocale } from "@/providers/locale-provider";

type RegionId = (typeof savingsCalculatorRegions)[number]["id"];

function formatBdt(amount: number, isBn: boolean) {
  const formatted = amount.toLocaleString("en-IN");
  return isBn ? `৳${formatted}` : `BDT ${formatted}`;
}

export function SavingsCalculatorCard() {
  const { isBn } = useLocale();
  const [regionId, setRegionId] = React.useState<RegionId>("europe");

  const active =
    savingsCalculatorRegions.find((r) => r.id === regionId) ??
    savingsCalculatorRegions[0];
  const saved = active.brokerCostBdt - active.legalCostBdt;
  const savedPct = Math.round((saved / active.brokerCostBdt) * 100);
  const legalBarWidth = Math.max(
    14,
    Math.round((active.legalCostBdt / active.brokerCostBdt) * 100)
  );

  const options = savingsCalculatorRegions.map((r) => ({
    value: r.id,
    label: isBn ? r.labelBn : r.label,
  }));

  return (
    <div className="space-y-5 rounded-3xl bg-card p-4 xs:p-5 sm:space-y-6 sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Calculator className="h-3.5 w-3.5 text-accent" />
            {isBn ? "খরচ সাশ্রয় ক্যালকুলেটর" : "Cost Savings Estimator"}
          </span>
          <h3 className="type-card text-foreground">
            {isBn
              ? "দালাল ছাড়া সরাসরি আবেদন করলে কত টাকা বাঁচবে?"
              : "How Much You Save Going Direct vs. Broker"}
          </h3>
        </div>
        <FilterPills
          options={options}
          value={regionId}
          onChange={setRegionId}
        />
      </div>

      <div className="grid gap-3.5 sm:grid-cols-3">
        <StatTile
          value={formatBdt(active.brokerCostBdt, isBn)}
          label={isBn ? "গড় দালাল/এজেন্সি খরচ" : "Avg. Broker Trap Cost"}
          icon={<ShieldAlert className="h-4 w-4" />}
          iconClassName="bg-accent/12 text-accent"
          valueClassName="text-accent"
          className="bg-muted/55"
        />
        <StatTile
          value={formatBdt(active.legalCostBdt, isBn)}
          label={isBn ? "আনুমানিক লিগ্যাল খরচ" : "Est. Direct Legal Cost"}
          icon={<ShieldCheck className="h-4 w-4" />}
          iconClassName="bg-primary/12 text-primary"
          valueClassName="text-primary"
          className="bg-muted/55"
        />
        <StatTile
          value={`${formatBdt(saved, isBn)} (${savedPct}%)`}
          label={isBn ? "আপনার আনুমানিক সাশ্রয়" : "Estimated Money Saved"}
          icon={<PiggyBank className="h-4 w-4" />}
          iconClassName="bg-brand-gold/15 text-brand-gold"
          valueClassName="text-brand-teal"
          className="bg-secondary/70"
        />
      </div>

      <div className="space-y-2.5 rounded-2xl bg-muted/45 p-3.5 sm:p-4">
        <div className="flex flex-col gap-1 text-xs font-semibold sm:flex-row sm:items-center sm:justify-between">
          <span className="text-primary">
            {isBn ? "লিগ্যাল ডিরেক্ট রুট" : "Direct Legal Route"}
          </span>
          <span className="text-muted-foreground">
            {isBn ? active.noteBn : active.note}
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-accent/20">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${legalBarWidth}%` }}
          />
        </div>
      </div>
    </div>
  );
}
