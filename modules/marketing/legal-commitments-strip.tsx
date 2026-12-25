"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { BdFlagBackdrop, BdFlagIcon } from "@/components/shared";

interface LegalCommitmentsStripProps {
  doTitle: string;
  doList: readonly string[];
  dontTitle: string;
  dontList: readonly string[];
}

export function LegalCommitmentsStrip({
  doTitle,
  doList,
  dontTitle,
  dontList,
}: LegalCommitmentsStripProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="relative space-y-4 overflow-hidden rounded-3xl bg-secondary/65 p-6 sm:p-8">
        <BdFlagBackdrop variant="card" pattern="horizon" />
        <div className="relative z-10 flex items-center gap-2">
          <BdFlagIcon />
          <h3 className="type-card text-foreground">{doTitle}</h3>
        </div>
        <ul className="relative z-10 space-y-2.5">
          {doList.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-2xl bg-card/90 px-4 py-3 text-sm font-medium text-foreground"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4 rounded-3xl bg-card p-6 sm:p-8">
        <h3 className="type-card text-foreground">{dontTitle}</h3>
        <ul className="space-y-2.5">
          {dontList.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-2xl bg-muted/55 px-4 py-3 text-sm font-medium text-foreground"
            >
              <XCircle className="h-4 w-4 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
