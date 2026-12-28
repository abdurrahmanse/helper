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
export { createMutation } from "@/lib/api/create-mutation";
export {
  bookmarkResponseSchema,
  actionAckSchema,
  type BookmarkResponse,
  type ActionAckResponse,
} from "@/lib/api/mutation-schemas";
export type {
  MutationConfig,
  MutationHttpMethod,
  ResourceConfig,
  ResourceParams,
} from "@/lib/api/types";
