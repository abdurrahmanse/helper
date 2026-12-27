"use client";

import * as React from "react";
import { useMounted } from "@/hooks";
import { hasRemoteApi } from "@/lib/api-client";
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

export type { Locale };

const DictionaryContext = React.createContext<Dictionary | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useAppPreferencesStore((s) => s.locale);
  const [remoteDict, setRemoteDict] = React.useState<
    Partial<Record<Locale, Dictionary>>
  >({});

  React.useEffect(() => {
    syncLocalePersistence(locale);

    if (!hasRemoteApi || remoteDict[locale]) return;

    let cancelled = false;
    void i18nRepository
      .getDictionary(locale)
      .then((dict) => {
        if (!cancelled) {
          setRemoteDict((prev) => ({ ...prev, [locale]: dict }));
        }
      })
      .catch(() => {
        // Fallback silently to local dictionary
      });

    return () => {
      cancelled = true;
    };
  }, [locale, remoteDict]);

  const activeDictionary = remoteDict[locale] ?? localDictionaries[locale];

  return (
    <DictionaryContext.Provider value={activeDictionary}>
      {children}
    </DictionaryContext.Provider>
  );
}

/**
 * Modern, API-ready i18n hook.
 * Provides active locale, dictionary lookup `t(key, params)`, DTO field
 * localizer `localize(item, field)`, bilingual `pick()`, and Intl formatters.
 */
export function useI18n() {
  const mounted = useMounted();
  const storedLocale = useAppPreferencesStore((s) => s.locale);
  const setLocale = useAppPreferencesStore((s) => s.setLocale);
  const toggleLocale = useAppPreferencesStore((s) => s.toggleLocale);
  const contextDict = React.useContext(DictionaryContext);

  const locale: Locale = mounted ? storedLocale : DEFAULT_LOCALE;
  const isBn = locale === "bn";
  const dictionary = mounted
    ? (contextDict ?? localDictionaries[locale])
    : localDictionaries[DEFAULT_LOCALE];

  return {
    locale,
    isBn,
    meta: LOCALE_META[locale],
    dir: LOCALE_META[locale].dir,
    supportedLocales: SUPPORTED_LOCALES,
    setLocale,
    toggleLocale,
    t: (key: DictionaryKey, params?: TranslateParams) =>
      translate(locale, key, params, dictionary),
    localize: <T extends Record<string, unknown>>(
      item: T,
      field: keyof T & string
    ) => localizeField(item, field, locale),
    pick: <T,>(pair: BilingualPair<T>): T => pickLocale(pair, locale),
    formatNumber: (value: number) => formatLocaleNumber(value, locale),
    formatCurrency: (value: number, currency: "BDT" | "USD") =>
      formatLocaleCurrency(value, currency, locale),
  };
}

/** Backwards-compatible alias for `useI18n()`. */
export const useLocale = useI18n;
