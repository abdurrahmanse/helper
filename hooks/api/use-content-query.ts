"use client";

import {
  keepPreviousData,
  useQuery,
  type DefinedUseQueryResult,
} from "@tanstack/react-query";
import { STALE_TIME } from "@/lib/api/query-config";
import type { ContentQueryOptions } from "@/hooks/types";

const hasRemoteApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

/**
 * Content query with instant static fallback:
 * - In local mode (`!hasRemoteApi`), treats seed data as fresh (`staleTime: Infinity`)
 *   to avoid redundant hydration re-fetches and double renders.
 * - When `NEXT_PUBLIC_API_URL` is set, revalidates from the REST API on mount.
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
    staleTime: hasRemoteApi ? staleTime : Infinity,
    refetchOnMount: hasRemoteApi,
    refetchOnReconnect: hasRemoteApi,
    enabled,
    placeholderData: keepPrevious ? keepPreviousData : undefined,
  }) as DefinedUseQueryResult<T, Error>;
}
