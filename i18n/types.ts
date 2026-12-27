import type { Locale } from "../i18n/config.ts";
import type { enDictionary } from "../i18n/dictionaries/en.ts";

export type { Locale };

export type Dictionary = typeof enDictionary;

export type BilingualPair<T = string> = {
  readonly bn: T;
  readonly en: T;
};

export type TranslateParams = Record<string, string | number>;

type Join<K, P> = K extends string
  ? P extends string
    ? `${K}.${P}`
    : never
  : never;

type Leaves<T> = T extends Record<string, unknown>
  ? {
      [K in keyof T]: T[K] extends Record<string, unknown>
        ? Join<K, Leaves<T[K]>>
        : K;
    }[keyof T]
  : never;

export type DictionaryKey = Leaves<Dictionary>;
