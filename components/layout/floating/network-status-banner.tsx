"use client";

import * as React from "react";
import { Wifi, WifiOff } from "lucide-react";
import { useInvalidateQueries, useOnlineStatus } from "@/hooks";
import { translate } from "@/i18n";
import { useAppPreferencesStore } from "@/stores";

export function NetworkStatusBanner() {
  const isOnline = useOnlineStatus();
  const { invalidateAll } = useInvalidateQueries();
  const locale = useAppPreferencesStore((s) => s.locale);
  const [showRestored, setShowRestored] = React.useState(false);

  React.useEffect(() => {
    let hideTimer: number | undefined;

    const handleOnline = () => {
      setShowRestored(true);
      void invalidateAll();
      hideTimer = window.setTimeout(() => setShowRestored(false), 3000);
    };

    const handleOffline = () => {
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
      setShowRestored(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [invalidateAll]);

  if (isOnline && !showRestored) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-opacity ${
        isOnline
          ? "bg-primary text-primary-foreground"
          : "bg-accent text-accent-foreground"
      }`}
    >
      {isOnline ? (
        <Wifi className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>
        {translate(locale, isOnline ? "errors.backOnline" : "errors.offline")}
      </span>
    </div>
  );
}
