"use client";

import * as React from "react";
import { useQueryClient, type QueryKey } from "@tanstack/react-query";

/** Cache control helpers: invalidate one key, a prefix, or everything. */
export function useInvalidateQueries() {
  const queryClient = useQueryClient();

  const invalidate = React.useCallback(
    (queryKey: QueryKey) => queryClient.invalidateQueries({ queryKey }),
    [queryClient]
  );

  const invalidateAll = React.useCallback(
    () => queryClient.invalidateQueries(),
    [queryClient]
  );

  const resetAll = React.useCallback(
    () => queryClient.resetQueries(),
    [queryClient]
  );

  return { invalidate, invalidateAll, resetAll };
}
