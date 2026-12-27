import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  LOCALE_META,
  type Locale,
} from "./config.ts";
import { bnDictionary } from "./dictionaries/bn.ts";
import { enDictionary } from "./dictionaries/en.ts";
import type {
  BilingualPair,
  Dictionary,
  DictionaryKey,
  TranslateParams,
} from "./types.ts";

export const localDictionaries: Record<Locale, Dictionary> = {
  bn: bnDictionary,
  en: enDictionary,
};

function resolvePath(obj: Record<string, unknown>, path: string): string | undefined {
  let current: unknown = obj;
  for (const segment of path.split(".")) {
    if (current && typeof current === "object" && segment in current) {
      current = (current as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }
  return typeof current === "string" ? current : undefined;
}

function interpolate(template: string, params?: TranslateParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`
  );
}

/**
 * Type-safe dot-notation dictionary lookup with `{variable}` interpolation
 * and graceful fallback to DEFAULT_LOCALE.
 */
export function translate(
  locale: Locale,
  key: DictionaryKey,
  params?: TranslateParams,
  dictionary?: Dictionary
): string {
  const dict = dictionary ?? localDictionaries[locale] ?? localDictionaries[DEFAULT_LOCALE];
  const raw =
    resolvePath(dict as unknown as Record<string, unknown>, key) ??
    resolvePath(localDictionaries[DEFAULT_LOCALE] as unknown as Record<string, unknown>, key) ??
    key;
  return interpolate(raw, params);
}

/**
 * Backend-ready DTO field localizer.
 * Supports both `{ title, titleBn }` and future nested `{ translations: { bn: { title } } }`.
 */
export function localizeField<T extends Record<string, unknown>>(
  item: T,
  field: keyof T & string,
  locale: Locale
): string {
  const translationsMap = item.translations as
    | Partial<Record<Locale, Record<string, unknown>>>
    | undefined;
  const nested = translationsMap?.[locale]?.[field];
  if (typeof nested === "string" && nested.length > 0) {
    return nested;
  }

  if (locale === "bn") {
    const bnValue = item[`${field}Bn`];
    if (typeof bnValue === "string" && bnValue.length > 0) {
      return bnValue;
    }
  }

  const baseValue = item[field];
  return typeof baseValue === "string" ? baseValue : "";
}

export function pickLocale<T>(pair: BilingualPair<T>, locale: Locale): T {
  return locale === "bn" ? pair.bn : pair.en;
}

export function formatLocaleNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(LOCALE_META[locale].bcp47).format(value);
}

export function formatLocaleCurrency(
  value: number,
  currency: "BDT" | "USD",
  locale: Locale
): string {
  return new Intl.NumberFormat(LOCALE_META[locale].bcp47, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Syncs `<html lang>`, `<html dir>`, and the `helper_locale` cookie
 * so future SSR / middleware / API routes know the user's chosen language.
 */
export function syncLocalePersistence(locale: Locale): void {
  if (typeof document === "undefined") return;
  const meta = LOCALE_META[locale];
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
  document.cookie = `${LOCALE_COOKIE_NAME}=${meta.code}; path=/; max-age=31536000; SameSite=Lax`;
}
