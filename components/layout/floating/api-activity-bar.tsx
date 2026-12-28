"use client";

import { useApiActivity } from "@/hooks";

export function ApiActivityBar() {
  const { isBusy } = useApiActivity();

  if (!isBusy) return null;

  return (
    <div
      role="progressbar"
      aria-label="Syncing data"
      aria-busy="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-primary animate-pulse"
    />
  );
}
