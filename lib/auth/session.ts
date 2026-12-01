import { SignJWT, jwtVerify } from "jose";

/**
 * Signed session tokens (HS256 JWT). Kept free of Next.js request APIs so both the
 * proxy and server code can use it. To support several admin accounts later, put the
 * account id in `sub` and look it up in `verifySessionToken`.
 */
export const SESSION_COOKIE = "sbg_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secretKey(): Uint8Array | null {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

export function isAuthConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD) && secretKey() !== null;
}

export async function createSessionToken(subject = "admin"): Promise<string> {
  const key = secretKey();
  if (!key) throw new Error("SESSION_SECRET must be set (at least 32 characters).");
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(subject)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(key);
}

export async function verifySessionToken(token: string | undefined): Promise<{ sub: string } | null> {
  const key = secretKey();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    if (payload.role !== "admin" || typeof payload.sub !== "string") return null;
    return { sub: payload.sub };
  } catch {
    return null;
  }
}
