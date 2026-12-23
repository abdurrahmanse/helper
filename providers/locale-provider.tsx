"use client";

import * as React from "react";
import { useMounted } from "@/hooks";
import {
  useAppPreferencesStore,
  type Locale,
} from "@/stores/app-preferences-store";

export type { Locale };

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useAppPreferencesStore((s) => s.locale);

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <>{children}</>;
}

export function useLocale() {
  const mounted = useMounted();
  const storedLocale = useAppPreferencesStore((s) => s.locale);
  const setLocale = useAppPreferencesStore((s) => s.setLocale);
  const toggleLocale = useAppPreferencesStore((s) => s.toggleLocale);

  return {
    locale: mounted ? storedLocale : ("bn" as Locale),
    setLocale,
    toggleLocale,
  };
}
