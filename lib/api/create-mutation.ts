import type { ZodType } from "zod";
import type { MutationConfig } from "@/lib/api/types";

const hasRemoteApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

/**
 * Dual-mode mutation factory: dynamically loads the Axios transport only when
 * `NEXT_PUBLIC_API_URL` is configured, keeping initial client bundles lean.
 */
export function createMutation<TInput, TOutput>(
  config: MutationConfig<TInput, TOutput>
) {
  const { method, endpoint, schema, local } = config;

  return async (input: TInput): Promise<TOutput> => {
    if (hasRemoteApi) {
      const { apiDelete, apiPatch, apiPost, apiPut } = await import(
        "@/lib/api-client"
      );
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
