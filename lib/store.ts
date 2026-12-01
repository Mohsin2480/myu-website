import "server-only";
import { Redis } from "@upstash/redis";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Minimal key-value layer. Uses Upstash Redis when configured (production on Vercel).
 * Without credentials it falls back to a JSON file in `.data/` (local development) or to
 * memory (read-only builds), so the site still builds and runs.
 */
export interface Store {
  readonly kind: "redis" | "file" | "memory";
  hgetall<T>(key: string): Promise<Record<string, T>>;
  hget<T>(key: string, field: string): Promise<T | null>;
  hset<T>(key: string, field: string, value: T): Promise<void>;
  hdel(key: string, field: string): Promise<void>;
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  /** Increments a counter that expires `ttlSeconds` after it was created. */
  incrWithTtl(key: string, ttlSeconds: number): Promise<number>;
}

const PREFIX = "sbg:";

function redisCredentials() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export function isDatabaseConfigured() {
  return redisCredentials() !== null;
}

class RedisStore implements Store {
  readonly kind = "redis" as const;
  constructor(private r: Redis) {}
  async hgetall<T>(key: string) {
    return ((await this.r.hgetall<Record<string, T>>(PREFIX + key)) ?? {}) as Record<string, T>;
  }
  async hget<T>(key: string, field: string) {
    return (await this.r.hget<T>(PREFIX + key, field)) ?? null;
  }
  async hset<T>(key: string, field: string, value: T) {
    await this.r.hset(PREFIX + key, { [field]: value });
  }
  async hdel(key: string, field: string) {
    await this.r.hdel(PREFIX + key, field);
  }
  async get<T>(key: string) {
    return (await this.r.get<T>(PREFIX + key)) ?? null;
  }
  async set<T>(key: string, value: T) {
    await this.r.set(PREFIX + key, value);
  }
  async incrWithTtl(key: string, ttlSeconds: number) {
    const k = PREFIX + key;
    const n = await this.r.incr(k);
    if (n === 1) await this.r.expire(k, ttlSeconds);
    return n;
  }
}

type Dump = { hashes: Record<string, Record<string, unknown>>; values: Record<string, unknown> };
type Counter = { n: number; expiresAt: number };

/** File-backed store for local development (persists across restarts in `.data/db.json`). */
class LocalStore implements Store {
  private cache: Dump | null = null;
  private counters = new Map<string, Counter>();
  constructor(
    readonly kind: "file" | "memory",
    private file?: string,
  ) {}

  private async load(): Promise<Dump> {
    if (this.cache) return this.cache;
    if (this.file) {
      try {
        this.cache = JSON.parse(await fs.readFile(this.file, "utf8")) as Dump;
        return this.cache;
      } catch {
        /* first run: start empty */
      }
    }
    this.cache = { hashes: {}, values: {} };
    return this.cache;
  }
  private async save() {
    if (!this.file || !this.cache) return;
    await fs.mkdir(path.dirname(this.file), { recursive: true });
    await fs.writeFile(this.file, JSON.stringify(this.cache, null, 2));
  }
  private writable() {
    if (this.kind === "memory") {
      throw new Error(
        "Database is not configured. Connect Upstash Redis in Vercel (KV_REST_API_URL / KV_REST_API_TOKEN).",
      );
    }
  }
  async hgetall<T>(key: string) {
    const d = await this.load();
    return structuredClone((d.hashes[key] ?? {}) as Record<string, T>);
  }
  async hget<T>(key: string, field: string) {
    const d = await this.load();
    const v = d.hashes[key]?.[field];
    return v === undefined ? null : (structuredClone(v) as T);
  }
  async hset<T>(key: string, field: string, value: T) {
    this.writable();
    const d = await this.load();
    (d.hashes[key] ??= {})[field] = structuredClone(value);
    await this.save();
  }
  async hdel(key: string, field: string) {
    this.writable();
    const d = await this.load();
    if (d.hashes[key]) delete d.hashes[key][field];
    await this.save();
  }
  async get<T>(key: string) {
    const d = await this.load();
    const v = d.values[key];
    return v === undefined ? null : (structuredClone(v) as T);
  }
  async set<T>(key: string, value: T) {
    this.writable();
    const d = await this.load();
    d.values[key] = structuredClone(value);
    await this.save();
  }
  async incrWithTtl(key: string, ttlSeconds: number) {
    const now = Date.now();
    const c = this.counters.get(key);
    if (!c || c.expiresAt < now) {
      this.counters.set(key, { n: 1, expiresAt: now + ttlSeconds * 1000 });
      return 1;
    }
    c.n += 1;
    return c.n;
  }
}

const globalForStore = globalThis as unknown as { __sbgStore?: Store };

export function getStore(): Store {
  if (globalForStore.__sbgStore) return globalForStore.__sbgStore;
  const creds = redisCredentials();
  let store: Store;
  if (creds) {
    store = new RedisStore(new Redis({ url: creds.url, token: creds.token }));
  } else if (process.env.VERCEL) {
    // On Vercel without Redis: never pretend to save. Reads return defaults.
    store = new LocalStore("memory");
  } else {
    store = new LocalStore("file", path.join(process.cwd(), ".data", "db.json"));
  }
  globalForStore.__sbgStore = store;
  return store;
}
