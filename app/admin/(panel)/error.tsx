"use client";

import { ErrorView } from "@/components/ui/ErrorView";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorView reset={reset} digest={error.digest} homeHref="/admin" homeLabel="Back to dashboard" />;
}
