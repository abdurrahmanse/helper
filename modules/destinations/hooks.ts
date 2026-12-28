"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { destinationCorridors } from "@/data";
import { destinationsRepository } from "@/modules/destinations/repository";

export function useDestinationsQuery() {
  return useContentQuery({
    queryKey: queryKeys.destinations.all,
    queryFn: (signal) => destinationsRepository.getAll(signal),
    fallback: destinationCorridors,
  });
}
