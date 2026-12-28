import type { ZodType } from "zod";
import type { ResourceConfig, ResourceParams } from "@/lib/api/types";

const hasRemoteApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

/**
 * Repository factory: one declaration gives you a typed, Zod-validated
 * fetcher that dynamically loads the Axios API client only when
 * `NEXT_PUBLIC_API_URL` is set, and caches parsed local seed data otherwise.
 */
export function createResource<T>(config: ResourceConfig<T>) {
  const { endpoint, schema, local } = config;
  const localCache = new Map<string, T>();

  return async (
    params?: ResourceParams,
    signal?: AbortSignal
  ): Promise<T> => {
    if (hasRemoteApi) {
      const { apiGet } = await import("@/lib/api-client");
      return apiGet(endpoint, schema as ZodType<T>, { params, signal });
    }
    const cacheKey = params ? JSON.stringify(params) : "__default__";
    const cached = localCache.get(cacheKey);
    if (cached !== undefined) return cached;

    const parsed = (schema as ZodType<T>).parse(local(params));
    localCache.set(cacheKey, parsed);
    return parsed;
  };
}
