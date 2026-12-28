"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { professionPathways } from "@/data";
import { professionsRepository } from "@/modules/professions/repository";
import type { ProfessionSector } from "@/modules/professions/types";

export function useProfessionsQuery(sector: "all" | ProfessionSector = "all") {
  const fallback =
    sector === "all"
      ? professionPathways
      : professionPathways.filter((p) => p.sector === sector);

  return useContentQuery({
    queryKey: queryKeys.professions.list(sector),
    queryFn: (signal) => professionsRepository.getAll(sector, signal),
    fallback,
    keepPrevious: true,
  });
}
