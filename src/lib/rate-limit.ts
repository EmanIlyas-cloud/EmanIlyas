import { store } from "@/lib/redis";

/**
 * Fixed-window rate limiting.
 *
 * A fixed window (rather than a sliding log) keeps this to a single atomic
 * INCR + EXPIRE, which matters on serverless where every request pays the round
 * trip. Windows are short enough that boundary bursts stay acceptable.
 */

export type RateLimitRule = {
  limit: number;
  windowSeconds: number;
};

export const RATE_LIMITS = {
  /** Deliberately strict, to slow credential stuffing. */
  login: { limit: 8, windowSeconds: 300 },
  register: { limit: 5, windowSeconds: 3600 },
  passwordReset: { limit: 4, windowSeconds: 3600 },
  twoFactor: { limit: 10, windowSeconds: 600 },
  booking: { limit: 12, windowSeconds: 3600 },
  contact: { limit: 5, windowSeconds: 3600 },
  newsletter: { limit: 5, windowSeconds: 3600 },
  review: { limit: 4, windowSeconds: 86400 },
  chat: { limit: 40, windowSeconds: 600 },
  api: { limit: 120, windowSeconds: 60 },
  upload: { limit: 30, windowSeconds: 3600 },
} as const satisfies Record<string, RateLimitRule>;

export type RateLimitName = keyof typeof RATE_LIMITS;

export type RateLimitResult = {
  success: boolean;
  limit: number;
  remaining: number;
  /** Seconds until the current window resets. */
  retryAfter: number;
};

export async function rateLimit(name: RateLimitName, identifier: string): Promise<RateLimitResult> {
  const rule = RATE_LIMITS[name];
  const key = `ratelimit:${name}:${identifier}`;

  try {
    const { count, ttl } = await store().incr(key, rule.windowSeconds);
    return {
      success: count <= rule.limit,
      limit: rule.limit,
      remaining: Math.max(0, rule.limit - count),
      retryAfter: ttl,
    };
  } catch (error) {
    // Availability over enforcement: never lock users out because Redis blipped.
    console.error("[rate-limit] store unavailable, allowing request:", error);
    return { success: true, limit: rule.limit, remaining: rule.limit, retryAfter: 0 };
  }
}

export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.floor(Date.now() / 1000) + result.retryAfter),
    ...(result.success ? {} : { "Retry-After": String(result.retryAfter) }),
  };
}

/**
 * Best-effort client IP. Trusts `x-forwarded-for` because the app is expected to
 * run behind Vercel's proxy, which overwrites the header.
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip") ?? headers.get("cf-connecting-ip") ?? "127.0.0.1";
}
