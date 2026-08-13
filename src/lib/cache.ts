import { store } from "@/lib/redis";
import { stableKey } from "@/lib/utils";

/**
 * Read-through cache over the shared key/value store.
 *
 * This sits below Next.js' own ISR layer and exists for data that must be shared
 * across serverless instances — availability lookups, dashboard aggregates, AI
 * answers — where per-instance memoisation is not enough.
 */

const NAMESPACE = "cache:v1";

export const CACHE_TTL = {
  /** Availability changes as bookings land, so keep it short. */
  availability: 60,
  treatments: 60 * 15,
  doctors: 60 * 15,
  blog: 60 * 10,
  reviews: 60 * 10,
  faq: 60 * 60,
  analytics: 60 * 5,
  ai: 60 * 60 * 6,
} as const;

function keyFor(namespace: string, params?: unknown) {
  return params === undefined
    ? `${NAMESPACE}:${namespace}`
    : `${NAMESPACE}:${namespace}:${stableKey(params)}`;
}

export async function cached<T>(
  namespace: string,
  params: unknown,
  ttlSeconds: number,
  produce: () => Promise<T>,
): Promise<T> {
  const kv = store();
  const key = keyFor(namespace, params);

  try {
    const hit = await kv.get(key);
    if (hit !== null) return JSON.parse(hit) as T;
  } catch (error) {
    console.error("[cache] read failed:", error);
  }

  const value = await produce();

  try {
    // `undefined` is not representable in JSON; skip rather than poison the key.
    if (value !== undefined) await kv.set(key, JSON.stringify(value), ttlSeconds);
  } catch (error) {
    console.error("[cache] write failed:", error);
  }

  return value;
}

export async function invalidate(namespace: string): Promise<void> {
  const kv = store();
  try {
    const keys = await kv.keys(`${NAMESPACE}:${namespace}*`);
    if (keys.length) await kv.del(...keys);
  } catch (error) {
    console.error("[cache] invalidate failed:", error);
  }
}

export async function invalidateAll(namespaces: string[]): Promise<void> {
  await Promise.all(namespaces.map(invalidate));
}
