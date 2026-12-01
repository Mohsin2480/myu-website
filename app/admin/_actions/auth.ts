"use server";

import { redirect } from "next/navigation";
import { endSession, isAuthConfigured, passwordMatches, startSession } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return { error: "Admin login isn't set up yet. Add ADMIN_PASSWORD and SESSION_SECRET in Vercel." };
  }
  // 5 attempts per 15 minutes per IP.
  if (!(await rateLimit("login", 5, 15 * 60))) {
    return { error: "Too many attempts. Wait 15 minutes and try again." };
  }
  const password = String(formData.get("password") ?? "");
  if (!password || !passwordMatches(password)) {
    return { error: "That password isn't right." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}
