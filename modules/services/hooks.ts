"use client";

import * as React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { serviceItems } from "@/modules/services/data";
import { servicesRepository } from "@/modules/services/repository";

export function useServicesQuery() {
  return useQuery({
    queryKey: queryKeys.services.all,
    queryFn: () => servicesRepository.getAll(),
    initialData: serviceItems,
  });
}

export function useServiceDetailQuery(slug: string) {
  const fallback = serviceItems.find((item) => item.id === slug) ?? null;

  return useQuery({
    queryKey: queryKeys.services.detail(slug),
    queryFn: () => servicesRepository.getBySlug(slug),
    initialData: fallback,
    enabled: Boolean(slug),
  });
}

export function usePrefetchServiceDetail() {
  const queryClient = useQueryClient();

  return React.useCallback(
    (slug: string) => {
      void queryClient.prefetchQuery({
        queryKey: queryKeys.services.detail(slug),
        queryFn: () => servicesRepository.getBySlug(slug),
        staleTime: 60 * 1000,
      });
    },
    [queryClient]
  );
}
