import type { Ref } from "react";
import { Button } from "./Button";

/** Shown in place of a form after it was sent. Receives focus so screen readers read it. */
export function FormSent({
  ref,
  title,
  children,
  againLabel,
  onAgain,
}: {
  ref: Ref<HTMLDivElement>;
  title: string;
  children: React.ReactNode;
  againLabel: string;
  onAgain: () => void;
}) {
  return (
    <div ref={ref} tabIndex={-1} role="status" className="flex flex-col items-start gap-5 focus:outline-none">
      <span aria-hidden className="grid size-12 place-items-center rounded-pill bg-mint">
        <span className="mb-1 h-5 w-2.5 rotate-45 border-r-4 border-b-4 border-ink" />
      </span>
      <h3 className="text-subheading text-text-1">{title}</h3>
      <p className="max-w-prose text-body text-text-2">{children}</p>
      <Button variant="secondary" onClick={onAgain}>
        {againLabel}
      </Button>
    </div>
  );
}
