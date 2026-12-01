import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getStore } from "./store";

/** Client IP from Vercel's forwarding headers, hashed so raw IPs are never stored. */
export async function clientKey(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

/** Fixed-window limiter. Returns true when the action is allowed. */
export async function rateLimit(bucket: string, limit: number, windowSeconds: number): Promise<boolean> {
  const key = `rl:${bucket}:${await clientKey()}`;
  try {
    const count = await getStore().incrWithTtl(key, windowSeconds);
    return count <= limit;
  } catch {
    return true; // never lock people out because the limiter itself failed
  }
}
