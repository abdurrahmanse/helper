import type { ZodType } from "zod";

export type ApiErrorKind =
  | "network"
  | "timeout"
  | "cancelled"
  | "unauthorized"
  | "forbidden"
  | "notFound"
  | "validation"
  | "rateLimited"
  | "server"
  | "schema"
  | "unknown";

export interface ApiErrorMeta {
  kind?: ApiErrorKind;
  requestId?: string;
  serverMessage?: string;
}

export interface AxiosLikeError {
  isAxiosError: true;
  code?: string;
  message?: string;
  response?: {
    status?: number;
    data?: unknown;
    headers?: Record<string, unknown>;
  };
}

export type ResourceParams = Record<string, string | number | boolean | undefined>;

export interface ResourceConfig<T> {
  endpoint: string;
  schema: ZodType<T>;
  local: (params?: ResourceParams) => unknown;
}

export type MutationHttpMethod = "POST" | "PUT" | "PATCH" | "DELETE";

export interface MutationConfig<TInput, TOutput> {
  method: MutationHttpMethod;
  endpoint: string | ((input: TInput) => string);
  schema: ZodType<TOutput>;
  local: (input: TInput) => TOutput | Promise<TOutput>;
}
