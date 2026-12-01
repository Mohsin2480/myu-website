"use client";

import { useRouter } from "next/navigation";
import { useCallback, useTransition } from "react";
import type { ActionResult } from "@/app/admin/_actions/result";
import { useToast } from "./Toast";

/** Runs a server action in a transition, shows a toast and refreshes the page data. */
export function useAction() {
  const [pending, start] = useTransition();
  const toast = useToast();
  const router = useRouter();

  const run = useCallback(
    (fn: () => Promise<ActionResult>, opts?: { onSuccess?: (r: ActionResult) => void; quiet?: boolean }) =>
      new Promise<ActionResult>((resolve) => {
        start(async () => {
          let result: ActionResult;
          try {
            result = await fn();
          } catch {
            result = { ok: false, message: "Network error. Check your connection and try again." };
          }
          if (!result.ok || !opts?.quiet) toast(result.message, result.ok ? "success" : "error");
          if (result.ok) {
            opts?.onSuccess?.(result);
            router.refresh();
          }
          resolve(result);
        });
      }),
    [router, toast],
  );

  return { pending, run };
}
