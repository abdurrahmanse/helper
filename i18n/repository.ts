import { z } from "zod";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { API_ENDPOINTS } from "@/config/endpoints";
import type { Dictionary, Locale } from "@/i18n/types";
import { localDictionaries } from "@/i18n/translator";

const dictionarySchema = z.object({
  common: z.record(z.string(), z.string()),
  status: z.record(z.string(), z.string()),
  actions: z.record(z.string(), z.string()),
});

export const i18nRepository = {
  async getDictionary(locale: Locale): Promise<Dictionary> {
    if (hasRemoteApi) {
      const remote = await apiGet(
        API_ENDPOINTS.i18n.dictionary(locale),
        dictionarySchema
      );
      return {
        common: { ...localDictionaries[locale].common, ...remote.common },
        status: { ...localDictionaries[locale].status, ...remote.status },
        actions: { ...localDictionaries[locale].actions, ...remote.actions },
      } as Dictionary;
    }
    return localDictionaries[locale];
  },
};
