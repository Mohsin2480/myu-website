"use client";

import "./globals.css";
import { ErrorView } from "@/components/ui/ErrorView";

/** Last-resort boundary when the root layout itself fails. Fonts fall back to system Noto Sans. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-ground text-ink">
        <ErrorView reset={reset} digest={error.digest} />
      </body>
    </html>
  );
}
