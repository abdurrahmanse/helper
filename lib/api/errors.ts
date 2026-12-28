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

export const RETRYABLE_KINDS: readonly ApiErrorKind[] = [
  "network",
  "timeout",
  "server",
  "rateLimited",
];

/** Maps an HTTP status / transport code to a stable, UI-friendly error kind. */
export function classifyError(status: number, code?: string): ApiErrorKind {
  if (code === "ERR_CANCELED") return "cancelled";
  if (code === "ECONNABORTED" || code === "ETIMEDOUT") return "timeout";
  if (code === "SCHEMA_VALIDATION_ERROR") return "schema";
  if (status === 0 || code === "ERR_NETWORK") return "network";
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "notFound";
  if (status === 429) return "rateLimited";
  if (status === 400 || status === 422) return "validation";
  if (status >= 500) return "server";
  return "unknown";
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;
  readonly kind: ApiErrorKind;
  readonly requestId?: string;
  readonly serverMessage?: string;

  constructor(
    message: string,
    status = 500,
    code = "API_ERROR",
    details?: unknown,
    meta: ApiErrorMeta = {}
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.kind = meta.kind ?? classifyError(status, code);
    this.requestId = meta.requestId;
    this.serverMessage = meta.serverMessage;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function isRetryableKind(kind: ApiErrorKind): boolean {
  return RETRYABLE_KINDS.includes(kind);
}

interface AxiosLikeError {
  isAxiosError: true;
  code?: string;
  message?: string;
  response?: {
    status?: number;
    data?: unknown;
    headers?: Record<string, unknown>;
  };
}

function isAxiosLike(error: unknown): error is AxiosLikeError {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { isAxiosError?: boolean }).isAxiosError === true
  );
}

/** Normalizes any thrown value (Axios error, ApiError, Error) into an ApiError. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (isAxiosLike(error)) {
    const status = error.response?.status ?? 0;
    const data = (error.response?.data ?? {}) as {
      message?: unknown;
      code?: unknown;
      details?: unknown;
    };
    const serverMessage =
      typeof data.message === "string" ? data.message : undefined;
    const code =
      typeof data.code === "string" ? data.code : (error.code ?? "API_ERROR");
    const requestIdHeader = error.response?.headers?.["x-request-id"];

    return new ApiError(
      serverMessage ?? error.message ?? "Network error",
      status,
      code,
      data.details,
      {
        serverMessage,
        requestId:
          typeof requestIdHeader === "string" ? requestIdHeader : undefined,
      }
    );
  }

  return new ApiError(
    error instanceof Error ? error.message : "Unknown error",
    500,
    "UNKNOWN_ERROR"
  );
}
