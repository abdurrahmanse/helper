"use client";

import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import type { ApiActivity } from "@/hooks/types";

/** Global count of in-flight queries & mutations (drives loading indicators). */
export function useApiActivity(): ApiActivity {
  const fetching = useIsFetching();
  const mutating = useIsMutating();

  return { fetching, mutating, isBusy: fetching + mutating > 0 };
}
