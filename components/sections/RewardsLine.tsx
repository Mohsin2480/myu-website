import { cn } from "@/lib/format";

/**
 * The rewards route: the AWS student rewards as stations on one line, ending at the total.
 * Values come from the spec (AWS student rewards program). Horizontal from lg, vertical below.
 */
const stations = [
  { kind: "step", label: "Create your AWS Builder account" },
  { kind: "step", label: "Verify with your student email or documents" },
  { kind: "reward", value: "$449", label: "12 months of Skill Builder Premium" },
  { kind: "reward", value: "$30", label: "AWS credits at 7 and 14 badges" },
  { kind: "reward", value: "$100", label: "AWS certification voucher at 21 badges" },
] as const;

export function RewardsLine({ total = "$579", className }: { total?: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <ol className="relative grid gap-0 lg:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.2fr)]">
        {/* the track */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[0.875rem] w-1.5 rounded-full bg-mint lg:top-[0.875rem] lg:right-8 lg:bottom-auto lg:left-2 lg:h-1.5 lg:w-auto"
        />
        {stations.map((s, i) => (
          <li key={i} className="relative flex gap-5 pb-10 lg:flex-col lg:gap-6 lg:pr-6 lg:pb-0">
            <span
              aria-hidden
              className={cn(
                "relative z-[1] mt-0.5 size-8 flex-none rounded-full shadow-[0_0_0_5px_var(--stop-bg,var(--color-ground))] lg:mt-0",
                s.kind === "reward" ? "bg-ink" : "bg-ground ring-[5px] ring-ink ring-inset",
              )}
            />
            <div className="flex flex-col gap-1.5">
              {s.kind === "reward" ? (
                <span className="t-data text-heading font-extrabold text-ink">{s.value}</span>
              ) : null}
              <span
                className={cn("text-body", s.kind === "reward" ? "font-semibold text-ink" : "text-ink-2")}
              >
                {s.label}
              </span>
            </div>
          </li>
        ))}
        <li className="relative flex gap-5 lg:flex-col lg:gap-6">
          <span
            aria-hidden
            className="relative z-[1] grid size-8 flex-none place-items-center rounded-full bg-mint shadow-[0_0_0_5px_var(--stop-bg,var(--color-ground))]"
          >
            <span className="size-3 rounded-full bg-navy" />
          </span>
          <div className="flex flex-col gap-1.5">
            <span className="t-data text-title font-extrabold text-ink">{total}</span>
            <span className="text-body font-semibold text-ink">Total student rewards</span>
          </div>
        </li>
      </ol>
    </div>
  );
}
