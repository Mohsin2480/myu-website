import { cn } from "@/lib/format";

/** Loading placeholder blocks on surface tokens (pulse is disabled for reduced motion). */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-plate bg-surface-2 motion-reduce:animate-none", className)}
    />
  );
}

export function PageSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto w-full max-w-content px-[calc(var(--m)/2)] section-y"
    >
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-6 h-16 w-3/4 max-w-xl" />
      <Skeleton className="mt-4 h-5 w-2/3 max-w-lg" />
      <div className="mt-[var(--m)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }, (_, i) => (
          <Skeleton key={i} className="h-72 rounded-tile" />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
