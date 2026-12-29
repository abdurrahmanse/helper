"use client";

import * as React from "react";

const subscribeClock = (onTick: () => void) => {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
};

const getClockEpochSec = () => Math.floor(Date.now() / 1000);
const getServerEpochSec = () => 0;

/**
 * SSR-safe, 1-second real-time clock hook backed by `useSyncExternalStore`.
 * Returns `null` during SSR and a live `Date` instance on the client.
 */
export function useLiveClock(): Date | null {
  const epochSec = React.useSyncExternalStore(
    subscribeClock,
    getClockEpochSec,
    getServerEpochSec
  );

  return epochSec > 0 ? new Date(epochSec * 1000) : null;
}
