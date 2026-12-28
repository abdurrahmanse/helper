"use client";

import {
  keepPreviousData,
  useQuery,
  type DefinedUseQueryResult,
} from "@tanstack/react-query";
import { STALE_TIME } from "@/lib/api/query-config";
import type { ContentQueryOptions } from "@/hooks/types";

/**
 * Content query with instant static fallback: renders seed data immediately,
 * then hydrates from the REST API when `NEXT_PUBLIC_API_URL` is configured.
 */
export function useContentQuery<T>({
  queryKey,
  queryFn,
  fallback,
  staleTime = STALE_TIME.content,
  enabled = true,
  keepPrevious = false,
}: ContentQueryOptions<T>): DefinedUseQueryResult<T, Error> {
  return useQuery({
    queryKey,
    queryFn: ({ signal }) => queryFn(signal),
    initialData: fallback,
    initialDataUpdatedAt: 0,
    staleTime,
    enabled,
    placeholderData: keepPrevious ? keepPreviousData : undefined,
  }) as DefinedUseQueryResult<T, Error>;
}
