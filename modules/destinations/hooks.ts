"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { destinationCorridors } from "@/modules/destinations/data";
import { destinationsRepository } from "@/modules/destinations/repository";

export function useDestinationsQuery() {
  return useQuery({
    queryKey: queryKeys.destinations.all,
    queryFn: () => destinationsRepository.getAll(),
    initialData: destinationCorridors,
  });
}
