import type { ZodType } from "zod";

export type ResourceParams = Record<string, string | number | boolean | undefined>;

export interface ResourceConfig<T> {
  endpoint: string;
  schema: ZodType<T>;
  local: (params?: ResourceParams) => unknown;
}
