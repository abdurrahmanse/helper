import { API_ENDPOINTS } from "@/config/endpoints";
import type { Dictionary, Locale } from "@/i18n/types";
import { localDictionaries } from "@/i18n/translator";

const hasRemoteApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

export const i18nRepository = {
  async getDictionary(locale: Locale): Promise<Dictionary> {
    if (hasRemoteApi) {
      const [{ z }, { apiGet }] = await Promise.all([
        import("zod"),
        import("@/lib/api-client"),
      ]);
      const dictionarySchema = z.object({
        common: z.record(z.string(), z.string()).optional(),
        theme: z.record(z.string(), z.string()).optional(),
        status: z.record(z.string(), z.string()).optional(),
        actions: z.record(z.string(), z.string()).optional(),
        errors: z.record(z.string(), z.string()).optional(),
      });
      const remote = await apiGet(
        API_ENDPOINTS.i18n.dictionary(locale),
        dictionarySchema
      );
      const base = localDictionaries[locale];
      return {
        ...base,
        common: { ...base.common, ...remote.common },
        theme: { ...base.theme, ...remote.theme },
        status: { ...base.status, ...remote.status },
        actions: { ...base.actions, ...remote.actions },
        errors: { ...base.errors, ...remote.errors },
      } as Dictionary;
    }
    return localDictionaries[locale];
  },
};
