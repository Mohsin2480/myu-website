import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

/**
 * Early gate for /admin and /api/admin. Every admin page, server action and route handler
 * also calls `requireAdmin()` itself, so this is defence in depth, not the only check.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Vercel Blob posts upload-completed callbacks here; handleUpload verifies their signature.
  if (pathname === "/api/admin/upload") return NextResponse.next();

  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (pathname === "/admin/login") {
    return session ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  if (session) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
