import { cn } from "@/lib/format";

/** Loading placeholder on concrete; the shimmer stops with reduced motion. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded-sm bg-concrete",
        "after:absolute after:inset-0 after:-translate-x-full after:bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.7),transparent)] after:content-[''] motion-safe:after:animate-[shimmer_1.4s_ease-in-out_infinite]",
        className,
      )}
    />
  );
}

export function PageSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="wrap section-y">
      <Skeleton className="h-16 w-2/3 max-w-xl md:h-24" />
      <Skeleton className="mt-6 h-5 w-1/2 max-w-md" />
      <div className="mt-16 flex flex-col">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="grid gap-6 border-b border-rule py-8 md:grid-cols-[6.5rem_1fr_16rem]">
            <Skeleton className="h-16 w-16" />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <Skeleton className="aspect-[16/10] rounded-md" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
