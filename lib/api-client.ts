import axios, {
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import type { ZodType } from "zod";
import { DEFAULT_LOCALE, isSupportedLocale, LOCALE_META } from "@/i18n/config";
import { useAppPreferencesStore } from "@/stores/app-preferences-store";
import { ApiError, toApiError } from "@/lib/api/errors";
import { getAuthToken, notifyUnauthorized } from "@/lib/api/auth-token";
import { createRequestId } from "@/lib/api/request-id";
import {
  computeBackoffDelay,
  shouldRetryRequest,
} from "@/lib/api/retry-policy";

export { ApiError };

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || "";
export const hasRemoteApi = Boolean(API_BASE_URL);

type RetryableConfig = InternalAxiosRequestConfig & { __retryCount?: number };

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 12000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const storeLocale = useAppPreferencesStore.getState().locale;
  const activeLocale = isSupportedLocale(storeLocale)
    ? storeLocale
    : DEFAULT_LOCALE;
  const bcp47 = LOCALE_META[activeLocale].bcp47;

  config.headers.set("Accept-Language", `${bcp47},${activeLocale};q=0.9`);
  config.headers.set("X-Locale", activeLocale);
  config.headers.set("X-Request-Id", createRequestId());

  const token = getAuthToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (error instanceof ApiError) {
      return Promise.reject(error);
    }

    const apiError = toApiError(error);
    const config = (error as { config?: RetryableConfig }).config;

    if (config) {
      const attemptsMade = config.__retryCount ?? 0;
      if (shouldRetryRequest(config.method, apiError.kind, attemptsMade)) {
        config.__retryCount = attemptsMade + 1;
        await sleep(computeBackoffDelay(config.__retryCount));
        return apiClient(config);
      }
    }

    if (apiError.kind === "unauthorized") {
      notifyUnauthorized();
    }
    return Promise.reject(apiError);
  }
);

function parseWithSchema<T>(data: unknown, schema: ZodType<T>, label: string): T {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new ApiError(
      `${label} failed schema validation.`,
      502,
      "SCHEMA_VALIDATION_ERROR",
      parsed.error.flatten()
    );
  }
  return parsed.data;
}

export async function apiGet<T>(
  url: string,
  schema: ZodType<T>,
  config?: AxiosRequestConfig
): Promise<T> {
  const { data } = await apiClient.get(url, config);
  return parseWithSchema(data, schema, `GET ${url}`);
}

export async function apiPost<TReq, TRes>(
  url: string,
  payload: TReq,
  schema: ZodType<TRes>,
  config?: AxiosRequestConfig
): Promise<TRes> {
  const { data } = await apiClient.post(url, payload, config);
  return parseWithSchema(data, schema, `POST ${url}`);
}

export async function apiPut<TReq, TRes>(
  url: string,
  payload: TReq,
  schema: ZodType<TRes>,
  config?: AxiosRequestConfig
): Promise<TRes> {
  const { data } = await apiClient.put(url, payload, config);
  return parseWithSchema(data, schema, `PUT ${url}`);
}

export async function apiPatch<TReq, TRes>(
  url: string,
  payload: TReq,
  schema: ZodType<TRes>,
  config?: AxiosRequestConfig
): Promise<TRes> {
  const { data } = await apiClient.patch(url, payload, config);
  return parseWithSchema(data, schema, `PATCH ${url}`);
}

export async function apiDelete<TRes>(
  url: string,
  schema: ZodType<TRes>,
  config?: AxiosRequestConfig
): Promise<TRes> {
  const { data } = await apiClient.delete(url, config);
  return parseWithSchema(data, schema, `DELETE ${url}`);
}
