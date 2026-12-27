import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import type { ZodType } from "zod";
import { DEFAULT_LOCALE, isSupportedLocale, LOCALE_META } from "@/i18n/config";
import { useAppPreferencesStore } from "@/stores/app-preferences-store";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || "";
export const hasRemoteApi = Boolean(API_BASE_URL);

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(
    message: string,
    status = 500,
    code = "API_ERROR",
    details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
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

  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("helper-auth-token");
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (
    error: AxiosError<{ message?: string; code?: string; details?: unknown }>
  ) => {
    const status = error.response?.status ?? 500;
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected network error occurred.";
    const code = error.response?.data?.code || error.code || "API_ERROR";
    return Promise.reject(
      new ApiError(message, status, code, error.response?.data?.details)
    );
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
