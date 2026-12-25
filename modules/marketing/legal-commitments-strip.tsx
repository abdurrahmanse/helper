"use client";

import { ChecklistCard } from "@/components/cards";
import { BdFlagIcon } from "@/components/shared";
import type { LegalCommitmentsStripProps } from "@/modules/marketing/types";

export function LegalCommitmentsStrip({
  doTitle,
  doList,
  dontTitle,
  dontList,
}: LegalCommitmentsStripProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <ChecklistCard
        title={doTitle}
        items={doList}
        variant="positive"
        leadingIcon={<BdFlagIcon />}
        backdropPattern="horizon"
      />
      <ChecklistCard title={dontTitle} items={dontList} variant="negative" />
    </div>
  );
}
