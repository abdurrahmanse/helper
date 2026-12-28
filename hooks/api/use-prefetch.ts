"use client";

import * as React from "react";
import { useQueryClient } from "@tanstack/react-query";
import { STALE_TIME } from "@/lib/api/query-config";
import type { PrefetchOptions } from "@/hooks/types";

/** Returns a stable `prefetch()` function for warming the cache imperatively. */
export function usePrefetch() {
  const queryClient = useQueryClient();

  return React.useCallback(
    <T,>({
      queryKey,
      queryFn,
      staleTime = STALE_TIME.dynamic,
    }: PrefetchOptions<T>) => {
      void queryClient.prefetchQuery({
        queryKey,
        queryFn: ({ signal }) => queryFn(signal),
        staleTime,
      });
    },
    [queryClient]
  );
}

/** Spreadable hover/focus/touch handlers that prefetch data on user intent. */
export function usePrefetchOnIntent<T>(options: PrefetchOptions<T>) {
  const prefetch = usePrefetch();
  const { queryKey, queryFn, staleTime } = options;

  const trigger = React.useCallback(() => {
    prefetch({ queryKey, queryFn, staleTime });
  }, [prefetch, queryKey, queryFn, staleTime]);

  return {
    onMouseEnter: trigger,
    onFocus: trigger,
    onTouchStart: trigger,
  };
}
