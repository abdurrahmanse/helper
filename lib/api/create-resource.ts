import type { ZodType } from "zod";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import type { ResourceConfig, ResourceParams } from "@/lib/api/types";

/**
 * Repository factory: one declaration gives you a typed, Zod-validated
 * fetcher that hits the REST API when `NEXT_PUBLIC_API_URL` is set and
 * caches the Zod-parsed local seed data in memory otherwise.
 */
export function createResource<T>(config: ResourceConfig<T>) {
  const { endpoint, schema, local } = config;
  const localCache = new Map<string, T>();

  return async (
    params?: ResourceParams,
    signal?: AbortSignal
  ): Promise<T> => {
    if (hasRemoteApi) {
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
