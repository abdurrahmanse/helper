export {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  LOCALE_META,
  isSupportedLocale,
  type Locale,
} from "@/i18n/config";
export {
  localDictionaries,
  translate,
  localizeField,
  pickLocale,
  formatLocaleNumber,
  formatLocaleCurrency,
  syncLocalePersistence,
} from "@/i18n/translator";
export { i18nRepository } from "@/i18n/repository";
export type {
  Dictionary,
  DictionaryKey,
  BilingualPair,
  TranslateParams,
} from "@/i18n/types";
