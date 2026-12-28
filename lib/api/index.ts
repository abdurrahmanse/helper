export {
  ApiError,
  classifyError,
  isApiError,
  isRetryableKind,
  toApiError,
  type ApiErrorKind,
} from "@/lib/api/errors";
export {
  RETRY_DEFAULTS,
  computeBackoffDelay,
  shouldRetryQuery,
  shouldRetryRequest,
} from "@/lib/api/retry-policy";
export {
  getAuthToken,
  setAuthToken,
  onUnauthorized,
  notifyUnauthorized,
} from "@/lib/api/auth-token";
export { createRequestId } from "@/lib/api/request-id";
export { STALE_TIME, GC_TIME } from "@/lib/api/query-config";
export { resolveErrorMessage } from "@/lib/api/error-message";
export { createResource } from "@/lib/api/create-resource";
export type { ResourceConfig, ResourceParams } from "@/lib/api/types";
