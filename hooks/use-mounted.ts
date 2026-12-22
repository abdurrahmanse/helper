"use client";

import * as React from "react";

const emptySubscribe = () => () => {};

/**
 * SSR-safe React 19 hook to check if running on the client after hydration.
 */
export function useMounted(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
