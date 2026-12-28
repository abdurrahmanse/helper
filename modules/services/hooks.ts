"use client";

import * as React from "react";
import { useContentQuery, usePrefetch } from "@/hooks";
import { STALE_TIME } from "@/lib/api/query-config";
import { queryKeys } from "@/lib/query-keys";
import { serviceItems } from "@/data";
import { servicesRepository } from "@/modules/services/repository";

export function useServicesQuery() {
  return useContentQuery({
    queryKey: queryKeys.services.all,
    queryFn: (signal) => servicesRepository.getAll(signal),
    fallback: serviceItems,
  });
}

export function useServiceDetailQuery(slug: string) {
  const fallback = serviceItems.find((item) => item.id === slug) ?? null;

  return useContentQuery({
    queryKey: queryKeys.services.detail(slug),
    queryFn: (signal) => servicesRepository.getBySlug(slug, signal),
    fallback,
    enabled: Boolean(slug),
  });
}

export function usePrefetchServiceDetail() {
  const prefetch = usePrefetch();

  return React.useCallback(
    (slug: string) => {
      prefetch({
        queryKey: queryKeys.services.detail(slug),
        queryFn: (signal) => servicesRepository.getBySlug(slug, signal),
        staleTime: STALE_TIME.dynamic,
      });
    },
    [prefetch]
  );
}
