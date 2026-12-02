import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/SectionHeading";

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
    <header className="mb-8 flex flex-col gap-4 border-b-[1.5px] border-line-cell pb-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-3">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="text-heading">{title}</h1>
        {description ? <p className="max-w-2xl text-body text-text-2">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </header>
  );
}

/** Configuration warning shown when an integration is missing. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-tag border-[1.5px] border-line-divider bg-surface-1 px-4 py-3"
    >
      <span aria-hidden className="mt-2 size-2 flex-none rounded-bar bg-mint" />
      <div className="text-label leading-normal text-text-1">{children}</div>
    </div>
  );
}
