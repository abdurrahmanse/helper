import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import type { ZodType } from "zod";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.trim() || "";
export const hasRemoteApi = Boolean(API_BASE_URL);

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(message: string, status = 500, code = "API_ERROR", details?: unknown) {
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
  if (typeof window !== "undefined") {
    const locale = window.localStorage.getItem("helper-locale") ?? "en";
    config.headers.set("X-Locale", locale);

    const token = window.localStorage.getItem("helper-auth-token");
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; code?: string; details?: unknown }>) => {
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

export async function apiGet<T>(
  url: string,
  schema: ZodType<T>,
  config?: AxiosRequestConfig
): Promise<T> {
  const { data } = await apiClient.get(url, config);
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new ApiError(
      "API response failed schema validation.",
      502,
      "SCHEMA_VALIDATION_ERROR",
      parsed.error.flatten()
    );
  }
  return parsed.data;
}

export async function apiPost<TReq, TRes>(
  url: string,
  payload: TReq,
  schema: ZodType<TRes>,
  config?: AxiosRequestConfig
): Promise<TRes> {
  const { data } = await apiClient.post(url, payload, config);
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new ApiError(
      "API mutation response failed schema validation.",
      502,
      "SCHEMA_VALIDATION_ERROR",
      parsed.error.flatten()
    );
  }
  return parsed.data;
}
