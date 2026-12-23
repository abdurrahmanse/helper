"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { professionPathways } from "@/modules/professions/data";
import { professionsRepository } from "@/modules/professions/repository";
import type { ProfessionSector } from "@/modules/professions/types";

export function useProfessionsQuery(sector: "all" | ProfessionSector = "all") {
  const initialData =
    sector === "all"
      ? professionPathways
      : professionPathways.filter((p) => p.sector === sector);

  return useQuery({
    queryKey: queryKeys.professions.list(sector),
    queryFn: () => professionsRepository.getAll(sector),
    initialData,
    placeholderData: keepPreviousData,
  });
}
