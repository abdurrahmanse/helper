import type { ZodType } from "zod";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import type { ResourceConfig, ResourceParams } from "@/lib/api/types";

/**
 * Repository factory: one declaration gives you a typed, Zod-validated
 * fetcher that hits the REST API when `NEXT_PUBLIC_API_URL` is set and
 * falls back to the local seed data otherwise.
 */
export function createResource<T>(config: ResourceConfig<T>) {
  const { endpoint, schema, local } = config;

  return async (
    params?: ResourceParams,
    signal?: AbortSignal
  ): Promise<T> => {
    if (hasRemoteApi) {
      return apiGet(endpoint, schema as ZodType<T>, { params, signal });
    }
    return (schema as ZodType<T>).parse(local(params));
  };
}
