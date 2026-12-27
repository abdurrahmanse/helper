"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { useMounted } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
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
  type DictionaryKey,
  type Locale,
  type TranslateParams,
} from "@/i18n";
import { useAppPreferencesStore } from "@/stores/app-preferences-store";

export type { Locale };

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useAppPreferencesStore((s) => s.locale);

  React.useEffect(() => {
    syncLocalePersistence(locale);
  }, [locale]);

  return <>{children}</>;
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
  const locale: Locale = mounted ? storedLocale : DEFAULT_LOCALE;
  const isBn = locale === "bn";

  const { data: dictionary = localDictionaries[locale] } = useQuery({
    queryKey: queryKeys.i18n.dictionary(locale),
    queryFn: () => i18nRepository.getDictionary(locale),
    initialData: localDictionaries[locale],
    staleTime: 1000 * 60 * 30,
  });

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
