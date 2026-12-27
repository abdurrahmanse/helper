import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  isSupportedLocale,
  type Locale,
} from "@/i18n/config";

/**
 * Resolves the visitor's preferred locale on the server from:
 * 1. `helper_locale` cookie
 * 2. `Accept-Language` request header
 * 3. `DEFAULT_LOCALE` ("bn")
 */
export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const cookieVal = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  if (isSupportedLocale(cookieVal)) return cookieVal;

  const headerStore = await headers();
  const acceptLang = headerStore.get("accept-language")?.toLowerCase() ?? "";
  if (acceptLang.startsWith("en")) return "en";
  if (acceptLang.startsWith("bn")) return "bn";

  return DEFAULT_LOCALE;
}
