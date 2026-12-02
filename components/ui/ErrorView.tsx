"use client";

import Link from "next/link";
import { Button, buttonClasses } from "./Button";
import { Eyebrow, Hl } from "./SectionHeading";

/** Shared body for error.tsx boundaries (public site and admin). */
export function ErrorView({
  reset,
  digest,
  homeHref = "/",
  homeLabel = "Return to the home page",
}: {
  reset: () => void;
  digest?: string;
  homeHref?: string;
  homeLabel?: string;
}) {
  return (
    <section aria-labelledby="error-title" className="relative isolate overflow-hidden section-y">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 texture" />
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-[calc(var(--m)/2)]">
        <Eyebrow>Something went wrong</Eyebrow>
        <h1 id="error-title" className="text-title">
          This page could not be <Hl>loaded.</Hl>
        </h1>
        <p className="max-w-xl text-body text-text-2">
          A temporary error prevented this page from loading. Please try again. If the problem persists,
          please contact us.
        </p>
        {digest ? <p className="t-data text-label text-text-3">Reference: {digest}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button onClick={reset} icon="arrow">
            Try again
          </Button>
          <Link href={homeHref} className={buttonClasses("secondary")}>
            {homeLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
