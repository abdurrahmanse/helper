"use client";

import * as React from "react";
import { useMounted } from "@/hooks";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  formatLocaleCurrency,
  formatLocaleNumber,
  i18nRepository,
  localDictionaries,
  localizeField,
  pickLocale,
  syncLocalePersistence,
  translate,
  type BilingualPair,
  type Dictionary,
  type DictionaryKey,
  type Locale,
  type TranslateParams,
} from "@/i18n";
import { useAppPreferencesStore } from "@/stores/app-preferences-store";
import { useApiMutation } from "@/hooks/api/use-api-mutation";
import { API_ENDPOINTS } from "@/config/endpoints";

export type { Locale };

const hasRemoteApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

type I18nContextValue = {
  locale: Locale;
  isBn: boolean;
  meta: (typeof LOCALE_META)[Locale];
  dir: (typeof LOCALE_META)[Locale]["dir"];
  supportedLocales: typeof SUPPORTED_LOCALES;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (key: DictionaryKey, params?: TranslateParams) => string;
  localize: <T extends Record<string, unknown>>(
    item: T,
    field: keyof T & string
  ) => string;
  pick: <T>(pair: BilingualPair<T>) => T;
  formatNumber: (value: number) => string;
  formatCurrency: (value: number, currency: "BDT" | "USD") => string;
};

const fallbackValue: I18nContextValue = {
  locale: DEFAULT_LOCALE,
  isBn: DEFAULT_LOCALE === "bn",
  meta: LOCALE_META[DEFAULT_LOCALE],
  dir: LOCALE_META[DEFAULT_LOCALE].dir,
  supportedLocales: SUPPORTED_LOCALES,
  setLocale: () => {},
  toggleLocale: () => {},
  t: (key, params) =>
    translate(DEFAULT_LOCALE, key, params, localDictionaries[DEFAULT_LOCALE]),
  localize: (item, field) => localizeField(item, field, DEFAULT_LOCALE),
  pick: (pair) => pickLocale(pair, DEFAULT_LOCALE),
  formatNumber: (value) => formatLocaleNumber(value, DEFAULT_LOCALE),
  formatCurrency: (value, currency) =>
    formatLocaleCurrency(value, currency, DEFAULT_LOCALE),
};

const I18nContext = React.createContext<I18nContextValue>(fallbackValue);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();
  const storedLocale = useAppPreferencesStore((s) => s.locale);
  const setStoredLocale = useAppPreferencesStore((s) => s.setLocale);
  const toggleStoredLocale = useAppPreferencesStore((s) => s.toggleLocale);
  const syncLocale = useApiMutation({
    mutationFn: async (next: Locale) => {
      if (hasRemoteApi) {
        const [{ apiPatch }, { actionAckSchema }] = await Promise.all([
          import("@/lib/api-client"),
          import("@/lib/api/mutation-schemas"),
        ]);
        return apiPatch(
          API_ENDPOINTS.marketing.saveLocale,
          { locale: next },
          actionAckSchema
        );
      }
      return { ok: true };
    },
    silent: true,
  });
  const [remoteDict, setRemoteDict] = React.useState<
    Partial<Record<Locale, Dictionary>>
  >({});

  React.useEffect(() => {
    syncLocalePersistence(storedLocale);

    if (!hasRemoteApi || remoteDict[storedLocale]) return;

    let cancelled = false;
    void i18nRepository
      .getDictionary(storedLocale)
      .then((dict) => {
        if (!cancelled) {
          setRemoteDict((prev) => ({ ...prev, [storedLocale]: dict }));
        }
      })
      .catch(() => {
        // Fallback silently to local dictionary
      });

    return () => {
      cancelled = true;
    };
  }, [storedLocale, remoteDict]);

  const setLocale = React.useCallback(
    (next: Locale) => {
      setStoredLocale(next);
      syncLocale.mutate(next);
    },
    [setStoredLocale, syncLocale]
  );

  const toggleLocale = React.useCallback(() => {
    const next: Locale = storedLocale === "bn" ? "en" : "bn";
    toggleStoredLocale();
    syncLocale.mutate(next);
  }, [storedLocale, toggleStoredLocale, syncLocale]);

  const activeLocale: Locale = mounted ? storedLocale : DEFAULT_LOCALE;
  const activeDictionary = mounted
    ? (remoteDict[activeLocale] ?? localDictionaries[activeLocale])
    : localDictionaries[DEFAULT_LOCALE];

  const value = React.useMemo<I18nContextValue>(
    () => ({
      locale: activeLocale,
      isBn: activeLocale === "bn",
      meta: LOCALE_META[activeLocale],
      dir: LOCALE_META[activeLocale].dir,
      supportedLocales: SUPPORTED_LOCALES,
      setLocale,
      toggleLocale,
      t: (key, params) => translate(activeLocale, key, params, activeDictionary),
      localize: (item, field) => localizeField(item, field, activeLocale),
      pick: (pair) => pickLocale(pair, activeLocale),
      formatNumber: (v) => formatLocaleNumber(v, activeLocale),
      formatCurrency: (v, currency) =>
        formatLocaleCurrency(v, currency, activeLocale),
    }),
    [activeLocale, activeDictionary, setLocale, toggleLocale]
  );

  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  );
}

/**
 * Modern, API-ready i18n hook.
 * Reads a single memoized context value — zero per-component subscriptions or mutations.
 */
export function useI18n(): I18nContextValue {
  return React.useContext(I18nContext);
}

/** Backwards-compatible alias for `useI18n()`. */
export const useLocale = useI18n;
