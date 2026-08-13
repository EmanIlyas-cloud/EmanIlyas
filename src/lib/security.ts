import { clientEnv } from "@/lib/env";

/**
 * Request-level defences that complement the HTTP headers set in `next.config.ts`.
 *
 * CSRF: the platform uses NextAuth's SameSite=Lax session cookies, which already
 * block cross-site form posts. `isSameOrigin` adds defence in depth by rejecting
 * mutating requests whose Origin/Referer does not match the deployment, covering
 * older clients and fetch-based CSRF.
 *
 * This module deliberately does not import `lib/api.ts`: the caller decides how to
 * signal a failure, which keeps the two modules acyclic.
 */

function allowedOrigins(): string[] {
  const origins = new Set<string>();

  const configured = clientEnv.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    try {
      origins.add(new URL(configured).origin);
    } catch {
      // A malformed NEXT_PUBLIC_SITE_URL must not disable origin checking.
    }
  }

  if (process.env.VERCEL_URL) origins.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    origins.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }

  return [...origins];
}

function safeOrigin(value: string): string | null {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

/**
 * Whether a request originates from this deployment.
 *
 * Browsers always send `Origin` on cross-origin mutating requests, so a missing
 * origin with a matching Host is treated as same-origin (server-to-server calls
 * and older clients), while a mismatching one is rejected.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const host = request.headers.get("host");

  const candidate =
    origin ?? (referer ? safeOrigin(referer) : null) ?? (host ? `https://${host}` : null);

  if (!candidate) return false;

  const permitted = allowedOrigins();
  const hostOrigins = host ? [`https://${host}`, `http://${host}`] : [];

  return permitted.includes(candidate) || hostOrigins.includes(candidate);
}

export {
  escapeHtml,
  isSafeUrl,
  maskEmail,
  safeRedirectPath,
  sanitizeRichText,
  sanitizeText,
} from "@/lib/sanitize";
