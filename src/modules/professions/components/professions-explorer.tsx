"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { professionPathways } from "@/src/modules/professions/data/professions-data";
import type { ProfessionSector } from "@/src/modules/professions/types";
import { ProfessionCard } from "@/src/modules/professions/components/profession-card";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";

const sectors: { value: "all" | ProfessionSector; label: string }[] = [
  { value: "all", label: "All Sectors" },
  { value: "healthcare", label: "Doctors & Nurses" },
  { value: "engineering", label: "Engineering" },
  { value: "technology", label: "IT & Software" },
  { value: "hospitality", label: "Hospitality" },
  { value: "trades", label: "Skilled Trades" },
];

export function ProfessionsExplorer() {
  const [sector, setSector] = React.useState<"all" | ProfessionSector>("all");
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return professionPathways.filter((item) => {
      const matchesSector = sector === "all" || item.sector === sector;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.topDestinations.some((d) => d.toLowerCase().includes(q));
      return matchesSector && matchesQuery;
    });
  }, [sector, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role or country..."
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-base font-medium text-foreground">
            No matching pathways found.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search or selecting &ldquo;All Sectors&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ProfessionCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
