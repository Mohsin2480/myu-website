import { Skeleton } from "@/components/ui/Skeleton";

export default function AdminLoading() {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-6">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-5 w-96 max-w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-28 rounded-tile" />
        ))}
      </div>
      <Skeleton className="h-80 rounded-tile" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
