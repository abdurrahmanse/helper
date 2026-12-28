import { translate } from "../../i18n/translator.ts";
import type { DictionaryKey, Locale } from "../../i18n/types.ts";
import { isApiError } from "./errors.ts";
import type { ApiErrorKind } from "./errors.ts";

export const ERROR_KIND_DICTIONARY_KEY: Record<ApiErrorKind, DictionaryKey> = {
  network: "errors.network",
  timeout: "errors.timeout",
  cancelled: "errors.cancelled",
  unauthorized: "errors.unauthorized",
  forbidden: "errors.forbidden",
  notFound: "errors.notFound",
  validation: "errors.validation",
  rateLimited: "errors.rateLimited",
  server: "errors.server",
  schema: "errors.schema",
  unknown: "errors.unknown",
};

/** Turns any thrown value into a friendly, localized sentence for the visitor. */
export function resolveErrorMessage(error: unknown, locale: Locale): string {
  if (isApiError(error)) {
    if (error.kind === "validation" && error.serverMessage) {
      return error.serverMessage;
    }
    return translate(locale, ERROR_KIND_DICTIONARY_KEY[error.kind]);
  }
  return translate(locale, "errors.unknown");
}
