export type ActionResult =
  | { ok: true; message: string; id?: string }
  | { ok: false; message: string; errors?: Record<string, string> };

export function failure(err: unknown): ActionResult {
  console.error(err);
  const msg = err instanceof Error ? err.message : "Something went wrong.";
  return {
    ok: false,
    message: msg.startsWith("Database is not configured") ? msg : "Couldn't save. Please try again.",
  };
}
