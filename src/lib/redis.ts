import Redis from "ioredis";

/**
 * Redis access with an in-process fallback.
 *
 * Production sets `REDIS_URL` and gets a shared, cross-instance store. Local
 * development, CI and preview builds fall back to a bounded in-memory map so that
 * rate limiting and caching still behave correctly within one process.
 */

export interface KeyValueStore {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlSeconds?: number): Promise<void>;
  del(...keys: string[]): Promise<void>;
  /** Atomically increments and returns the new value, setting a TTL on create. */
  incr(key: string, ttlSeconds: number): Promise<{ count: number; ttl: number }>;
  keys(pattern: string): Promise<string[]>;
  readonly kind: "redis" | "memory";
}

const MEMORY_MAX_ENTRIES = 5_000;

class MemoryStore implements KeyValueStore {
  readonly kind = "memory" as const;
  private data = new Map<string, { value: string; expiresAt: number }>();

  private sweep() {
    const now = Date.now();
    for (const [key, entry] of this.data) {
      if (entry.expiresAt <= now) this.data.delete(key);
    }
    // Bound memory: drop the oldest insertions once over the cap.
    while (this.data.size > MEMORY_MAX_ENTRIES) {
      const oldest = this.data.keys().next();
      if (oldest.done) break;
      this.data.delete(oldest.value);
    }
  }

  async get(key: string) {
    const entry = this.data.get(key);
    if (!entry) return null;
    if (entry.expiresAt <= Date.now()) {
      this.data.delete(key);
      return null;
    }
    return entry.value;
  }

  async set(key: string, value: string, ttlSeconds = 300) {
    this.data.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
    this.sweep();
  }

  async del(...keys: string[]) {
    for (const key of keys) this.data.delete(key);
  }

  async incr(key: string, ttlSeconds: number) {
    const now = Date.now();
    const entry = this.data.get(key);

    if (!entry || entry.expiresAt <= now) {
      this.data.set(key, { value: "1", expiresAt: now + ttlSeconds * 1000 });
      this.sweep();
      return { count: 1, ttl: ttlSeconds };
    }

    const count = Number(entry.value) + 1;
    entry.value = String(count);
    return { count, ttl: Math.max(1, Math.ceil((entry.expiresAt - now) / 1000)) };
  }

  async keys(pattern: string) {
    const regex = new RegExp(
      `^${pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`,
    );
    this.sweep();
    return [...this.data.keys()].filter((key) => regex.test(key));
  }
}

class RedisStore implements KeyValueStore {
  readonly kind = "redis" as const;
  constructor(private client: Redis) {}

  async get(key: string) {
    return this.client.get(key);
  }

  async set(key: string, value: string, ttlSeconds = 300) {
    await this.client.set(key, value, "EX", ttlSeconds);
  }

  async del(...keys: string[]) {
    if (keys.length) await this.client.del(...keys);
  }

  async incr(key: string, ttlSeconds: number) {
    // Pipelined so the counter and its expiry cost one round trip. EXPIRE uses
    // NX so an in-flight window is never extended by later hits.
    const results = await this.client.multi().incr(key).expire(key, ttlSeconds, "NX").ttl(key).exec();
    const count = Number(results?.[0]?.[1] ?? 1);
    const ttl = Number(results?.[2]?.[1] ?? ttlSeconds);
    return { count, ttl: ttl > 0 ? ttl : ttlSeconds };
  }

  async keys(pattern: string) {
    // SCAN rather than KEYS: KEYS blocks the server for the whole sweep.
    const found: string[] = [];
    let cursor = "0";
    do {
      const [next, batch] = await this.client.scan(cursor, "MATCH", pattern, "COUNT", 200);
      cursor = next;
      found.push(...batch);
    } while (cursor !== "0");
    return found;
  }
}

const globalForRedis = globalThis as unknown as {
  __maisonStore?: KeyValueStore;
  __maisonRedis?: Redis;
};

function createStore(): KeyValueStore {
  const url = process.env.REDIS_URL;
  if (!url) return new MemoryStore();

  try {
    const client =
      globalForRedis.__maisonRedis ??
      new Redis(url, {
        maxRetriesPerRequest: 2,
        // Commands issued before the socket is ready are queued rather than
        // rejected — otherwise the first request after a cold start always fails.
        enableOfflineQueue: true,
        connectTimeout: 5_000,
        commandTimeout: 2_000,
        retryStrategy: (times) => (times > 5 ? null : Math.min(times * 200, 2_000)),
      });

    globalForRedis.__maisonRedis = client;
    // ioredis emits `error` asynchronously; an unhandled one crashes the process.
    client.on("error", (error) => console.error("[redis]", error.message));
    return new RedisStore(client);
  } catch (error) {
    console.error("[redis] falling back to in-memory store:", error);
    return new MemoryStore();
  }
}

export function store(): KeyValueStore {
  globalForRedis.__maisonStore ??= createStore();
  return globalForRedis.__maisonStore;
}
