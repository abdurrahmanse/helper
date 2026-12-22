"use client";

import * as React from "react";
import { professionPathways } from "@/src/modules/professions/data/professions-data";
import type { ProfessionSector } from "@/src/modules/professions/types";
import { ProfessionCard } from "@/src/modules/professions/components/profession-card";
import { Button } from "@/src/components/ui/button";

const sectors: { value: "all" | ProfessionSector; label: string }[] = [
  { value: "all", label: "All Professions" },
  { value: "healthcare", label: "Doctors & Nurses" },
  { value: "engineering", label: "Engineering" },
  { value: "technology", label: "IT & Software" },
  { value: "hospitality", label: "Hospitality" },
  { value: "trades", label: "Skilled Trades" },
];

export function ProfessionsExplorer() {
  const [sector, setSector] = React.useState<"all" | ProfessionSector>("all");

  const filtered = React.useMemo(
    () =>
      sector === "all"
        ? professionPathways
        : professionPathways.filter((item) => item.sector === sector),
    [sector]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {sectors.map((item) => (
          <Button
            key={item.value}
            size="sm"
            variant={sector === item.value ? "default" : "outline"}
            onClick={() => setSector(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <ProfessionCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
