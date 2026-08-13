import { NextResponse } from "next/server";
import { ZodError, type ZodType } from "zod";
import { clientIp, rateLimit, rateLimitHeaders, type RateLimitName } from "@/lib/rate-limit";
import { isSameOrigin } from "@/lib/security";

/**
 * Shared plumbing for route handlers: one error shape, origin checking, rate
 * limiting and schema validation, so individual handlers stay declarative.
 */

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly code: string = "error",
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }

  static badRequest(message = "Invalid request.", details?: unknown) {
    return new ApiError(400, message, "bad_request", details);
  }
  static unauthorized(message = "You must be signed in.") {
    return new ApiError(401, message, "unauthorized");
  }
  static forbidden(message = "You do not have access to this resource.") {
    return new ApiError(403, message, "forbidden");
  }
  static notFound(message = "Not found.") {
    return new ApiError(404, message, "not_found");
  }
  static conflict(message = "That conflicts with an existing record.") {
    return new ApiError(409, message, "conflict");
  }
  static tooMany(message = "Too many requests. Please try again shortly.", retryAfter = 60) {
    return new ApiError(429, message, "rate_limited", { retryAfter });
  }
  static server(message = "Something went wrong on our side.") {
    return new ApiError(500, message, "server_error");
  }
}

export type ApiSuccess<T> = { ok: true; data: T };
export type ApiFailure = { ok: false; error: string; code: string; details?: unknown };

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json<ApiSuccess<T>>({ ok: true, data }, { status: 200, ...init });
}

export function created<T>(data: T, init?: ResponseInit) {
  return NextResponse.json<ApiSuccess<T>>({ ok: true, data }, { status: 201, ...init });
}

export function fail(error: unknown) {
  if (error instanceof ApiError) {
    const headers =
      error.status === 429 && error.details && typeof error.details === "object"
        ? { "Retry-After": String((error.details as { retryAfter?: number }).retryAfter ?? 60) }
        : undefined;

    return NextResponse.json<ApiFailure>(
      { ok: false, error: error.message, code: error.code, details: error.details },
      { status: error.status, headers },
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json<ApiFailure>(
      {
        ok: false,
        error: "Some fields need attention.",
        code: "validation_error",
        details: flattenZodError(error),
      },
      { status: 422 },
    );
  }

  console.error("[api] unhandled error:", error);
  return NextResponse.json<ApiFailure>(
    { ok: false, error: "Something went wrong on our side.", code: "server_error" },
    { status: 500 },
  );
}

export function flattenZodError(error: ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    out[key] ??= issue.message;
  }
  return out;
}

/** Reads a JSON body, rejecting oversized or malformed payloads. */
export async function readJsonBody(request: Request): Promise<unknown> {
  try {
    const text = await request.text();
    if (text.length > 512_000) throw ApiError.badRequest("Request body is too large.");
    return text ? JSON.parse(text) : {};
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw ApiError.badRequest("Request body must be valid JSON.");
  }
}

/** Reads and validates a JSON body against a schema. */
export async function parseJson<T>(request: Request, schema: ZodType<T>): Promise<T> {
  return schema.parse(await readJsonBody(request));
}

export type GuardOptions = {
  /** Named rate-limit bucket to apply, keyed by IP (plus `identity` when given). */
  limit?: RateLimitName;
  /** Extra identity component so per-user limits do not collide across users. */
  identity?: string;
  /**
   * Enforce that the request originates from this site. Defaults to true for
   * mutating methods; disable for webhooks, which are verified by signature.
   */
  sameOrigin?: boolean;
};

/**
 * Applies cross-cutting request guards. Returns headers the caller should merge
 * into a successful response so clients can see their remaining quota.
 */
export async function guard(
  request: Request,
  { limit, identity, sameOrigin }: GuardOptions = {},
): Promise<{ headers: Record<string, string>; ip: string }> {
  const mutating = !["GET", "HEAD", "OPTIONS"].includes(request.method);
  if ((sameOrigin ?? mutating) && !isSameOrigin(request)) {
    throw ApiError.forbidden("Cross-origin requests are not permitted.");
  }

  const ip = clientIp(request.headers);
  if (!limit) return { headers: {}, ip };

  const result = await rateLimit(limit, identity ? `${identity}:${ip}` : ip);
  if (!result.success) {
    throw ApiError.tooMany(
      "Too many requests. Please wait a moment and try again.",
      result.retryAfter,
    );
  }

  return { headers: rateLimitHeaders(result), ip };
}

/** Wraps a handler so thrown `ApiError`/`ZodError` become structured responses. */
export function route<Args extends unknown[]>(
  handler: (request: Request, ...args: Args) => Promise<Response>,
) {
  return async (request: Request, ...args: Args): Promise<Response> => {
    try {
      return await handler(request, ...args);
    } catch (error) {
      return fail(error);
    }
  };
}

export function paginationFrom(url: URL, { defaultPerPage = 12, maxPerPage = 60 } = {}) {
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const requested = Number(url.searchParams.get("perPage") ?? defaultPerPage) || defaultPerPage;
  const perPage = Math.min(maxPerPage, Math.max(1, requested));
  return { page, perPage, skip: (page - 1) * perPage, take: perPage };
}

export function paginationMeta(total: number, page: number, perPage: number) {
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  return {
    total,
    page,
    perPage,
    pageCount,
    hasPrevious: page > 1,
    hasNext: page < pageCount,
  };
}
