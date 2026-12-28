import type { ZodType } from "zod";
import {
  apiDelete,
  apiPatch,
  apiPost,
  apiPut,
  hasRemoteApi,
} from "@/lib/api-client";
import type { MutationConfig } from "@/lib/api/types";

/**
 * Dual-mode mutation factory: executes a typed, Zod-validated POST/PUT/PATCH/DELETE
 * call against `NEXT_PUBLIC_API_URL` when configured, or falls back to the local
 * handler so the UI works identically offline and in local development.
 */
export function createMutation<TInput, TOutput>(
  config: MutationConfig<TInput, TOutput>
) {
  const { method, endpoint, schema, local } = config;

  return async (input: TInput): Promise<TOutput> => {
    if (hasRemoteApi) {
      const url = typeof endpoint === "function" ? endpoint(input) : endpoint;
      switch (method) {
        case "POST":
          return apiPost(url, input, schema as ZodType<TOutput>);
        case "PUT":
          return apiPut(url, input, schema as ZodType<TOutput>);
        case "PATCH":
          return apiPatch(url, input, schema as ZodType<TOutput>);
        case "DELETE":
          return apiDelete(url, schema as ZodType<TOutput>);
      }
    }

    const result = await local(input);
    return (schema as ZodType<TOutput>).parse(result);
  };
}
