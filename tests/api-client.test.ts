import test from "node:test";
import assert from "node:assert/strict";
import {
  ApiError,
  classifyError,
  isApiError,
  isRetryableKind,
  toApiError,
} from "../lib/api/errors.ts";
import {
  computeBackoffDelay,
  shouldRetryQuery,
  shouldRetryRequest,
} from "../lib/api/retry-policy.ts";
import { resolveErrorMessage } from "../lib/api/error-message.ts";
import { createRequestId } from "../lib/api/request-id.ts";
import {
  getAuthToken,
  notifyUnauthorized,
  onUnauthorized,
  setAuthToken,
} from "../lib/api/auth-token.ts";
import {
  actionAckSchema,
  bookmarkResponseSchema,
} from "../lib/api/mutation-schemas.ts";
import { API_ENDPOINTS } from "../config/endpoints.ts";

test("classifyError maps transport codes and HTTP statuses accurately", () => {
  assert.equal(classifyError(0, "ERR_CANCELED"), "cancelled");
  assert.equal(classifyError(0, "ECONNABORTED"), "timeout");
  assert.equal(classifyError(0, "ETIMEDOUT"), "timeout");
  assert.equal(classifyError(200, "SCHEMA_VALIDATION_ERROR"), "schema");
  assert.equal(classifyError(0, "ERR_NETWORK"), "network");
  assert.equal(classifyError(401), "unauthorized");
  assert.equal(classifyError(403), "forbidden");
  assert.equal(classifyError(404), "notFound");
  assert.equal(classifyError(429), "rateLimited");
  assert.equal(classifyError(400), "validation");
  assert.equal(classifyError(422), "validation");
  assert.equal(classifyError(503), "server");
  assert.equal(classifyError(418), "unknown");
});

test("toApiError normalizes ApiError, Axios-like errors, and unknown values", () => {
  const existing = new ApiError("Already normalized", 404, "NOT_FOUND");
  assert.equal(toApiError(existing), existing);
  assert.equal(isApiError(existing), true);

  const axiosLike = {
    isAxiosError: true,
    code: "ERR_BAD_REQUEST",
    message: "Request failed",
    response: {
      status: 422,
      data: {
        message: "Email is invalid",
        code: "INVALID_EMAIL",
        details: { field: "email" },
      },
      headers: { "x-request-id": "req-123" },
    },
  };
  const normalized = toApiError(axiosLike);
  assert.equal(normalized.status, 422);
  assert.equal(normalized.code, "INVALID_EMAIL");
  assert.equal(normalized.kind, "validation");
  assert.equal(normalized.serverMessage, "Email is invalid");
  assert.equal(normalized.requestId, "req-123");

  const fromPlain = toApiError(new Error("Boom"));
  assert.equal(fromPlain.status, 500);
  assert.equal(fromPlain.code, "UNKNOWN_ERROR");
  assert.equal(fromPlain.message, "Boom");
});

test("retry policy only retries idempotent requests with retryable errors", () => {
  const serverErr = new ApiError("Down", 503);
  const nonApiErr = new Error("Unexpected client crash");

  assert.equal(isRetryableKind("network"), true);
  assert.equal(isRetryableKind("server"), true);
  assert.equal(isRetryableKind("validation"), false);

  assert.equal(shouldRetryRequest("get", "server", 0), true);
  assert.equal(shouldRetryRequest("GET", "network", 1), true);
  assert.equal(shouldRetryRequest("GET", "server", 2), false);
  assert.equal(shouldRetryRequest("POST", "server", 0), false);
  assert.equal(shouldRetryRequest("GET", "validation", 0), false);

  assert.equal(shouldRetryQuery(0, serverErr), false);
  assert.equal(shouldRetryQuery(0, nonApiErr), true);
  assert.equal(shouldRetryQuery(1, nonApiErr), false);
});

test("computeBackoffDelay stays within equal-jitter bounds", () => {
  const opts = { baseDelayMs: 400, maxDelayMs: 4000 };

  assert.equal(computeBackoffDelay(1, opts, () => 0), 200);
  assert.equal(computeBackoffDelay(1, opts, () => 1), 400);

  assert.equal(computeBackoffDelay(3, opts, () => 0), 800);
  assert.equal(computeBackoffDelay(3, opts, () => 1), 1600);

  const capped = computeBackoffDelay(10, opts, () => 0.5);
  assert.equal(capped, 3000);
});

test("resolveErrorMessage returns localized Bangla and English messages", () => {
  const netErr = new ApiError("Offline", 0, "ERR_NETWORK");
  const enMsg = resolveErrorMessage(netErr, "en");
  const bnMsg = resolveErrorMessage(netErr, "bn");
  assert.ok(enMsg.length > 5);
  assert.ok(bnMsg.length > 5);
  assert.notEqual(enMsg, bnMsg);

  const valErr = new ApiError("Invalid phone", 422, "VALIDATION", undefined, {
    serverMessage: "Phone number must start with 01",
  });
  assert.equal(
    resolveErrorMessage(valErr, "en"),
    "Phone number must start with 01"
  );
});

test("createRequestId produces unique non-empty identifiers", () => {
  const a = createRequestId();
  const b = createRequestId();
  assert.ok(a.length >= 8);
  assert.notEqual(a, b);
});

test("auth-token manages bearer token and 401 listeners cleanly", () => {
  setAuthToken("token-abc");
  assert.equal(getAuthToken(), "token-abc");

  let calls = 0;
  const unsubscribe = onUnauthorized(() => {
    calls += 1;
  });

  notifyUnauthorized();
  assert.equal(calls, 1);

  unsubscribe();
  notifyUnauthorized();
  assert.equal(calls, 1);

  setAuthToken(null);
  assert.equal(getAuthToken(), null);
});

test("mutation response schemas and REST mutation endpoints are valid", () => {
  const bookmark = bookmarkResponseSchema.parse({
    ok: true,
    id: "international-cv",
    saved: true,
  });
  assert.equal(bookmark.saved, true);

  const ack = actionAckSchema.parse({
    ok: true,
    message: "Saved",
    timestamp: new Date().toISOString(),
  });
  assert.equal(ack.ok, true);

  assert.equal(
    API_ENDPOINTS.services.bookmark("international-cv"),
    "/services/international-cv/bookmark"
  );
  assert.equal(
    API_ENDPOINTS.documents.toggleItem("epassport"),
    "/documents/epassport/toggle"
  );
  assert.equal(API_ENDPOINTS.cvGuide.saveOrder, "/cv-guide/order");
  assert.equal(
    API_ENDPOINTS.marketing.saveSavingsEstimate,
    "/tools/savings-estimates"
  );
});
