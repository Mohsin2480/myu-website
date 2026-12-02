import type { ReactNode } from "react";

/** Page header for admin screens: section name, title, what the screen is for, actions. */
export function AdminHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-col gap-5 border-b border-rule pb-7 md:flex-row md:items-end md:justify-between">
      <div className="flex min-w-0 flex-col gap-2">
        {eyebrow ? <p className="text-small font-bold text-mint-ink">{eyebrow}</p> : null}
        <h1 className="text-heading text-ink">{title}</h1>
        {description ? <p className="max-w-2xl text-body text-ink-2">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </header>
  );
}

/** Configuration warning shown when an integration is missing. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="flex items-start gap-3 rounded-sm bg-amber-wash px-4 py-3">
      <span aria-hidden className="mt-1.5 size-2.5 flex-none rounded-full bg-amber ring-2 ring-navy" />
      <div className="text-small text-ink">{children}</div>
    </div>
  );
}
