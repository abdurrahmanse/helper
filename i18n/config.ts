export const SUPPORTED_LOCALES = ["bn", "en"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "bn";

export const LOCALE_COOKIE_NAME = "helper_locale";

export const LOCALE_META: Record<
  Locale,
  {
    code: Locale;
    bcp47: string;
    label: string;
    nativeLabel: string;
    shortLabel: string;
    dir: "ltr" | "rtl";
  }
> = {
  bn: {
    code: "bn",
    bcp47: "bn-BD",
    label: "Bengali",
    nativeLabel: "বাংলা",
    shortLabel: "বাং",
    dir: "ltr",
  },
  en: {
    code: "en",
    bcp47: "en-US",
    label: "English",
    nativeLabel: "English",
    shortLabel: "EN",
    dir: "ltr",
  },
};

export function isSupportedLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  );
}
