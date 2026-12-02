"use client";

import Link from "next/link";
import { Button, buttonClasses } from "./Button";

/** Shared body for error.tsx boundaries (public site and admin): the line breaks off. */
export function ErrorView({
  reset,
  digest,
  homeHref = "/",
  homeLabel = "Back to home",
}: {
  reset: () => void;
  digest?: string;
  homeHref?: string;
  homeLabel?: string;
}) {
  return (
    <section aria-labelledby="error-title" className="section-y">
      <div className="wrap flex flex-col gap-7">
        <svg aria-hidden viewBox="0 0 240 24" className="h-6 w-60">
          <path d="M4 12 H120" stroke="#1ee37b" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M150 12 H236"
            stroke="#d8dfdc"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="2 14"
          />
          <circle cx="132" cy="12" r="8" fill="#ffb020" stroke="#0b1d2e" strokeWidth="4" />
        </svg>
        <h1 id="error-title" className="max-w-[16ch] text-title">
          This page didn’t load.
        </h1>
        <p className="max-w-xl text-lead text-ink-2">
          Something on our side stopped it. Try again, and if it keeps happening, tell us on the contact page.
        </p>
        {digest ? <p className="t-data text-small text-ink-3">Reference {digest}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button onClick={reset}>Try again</Button>
          <Link href={homeHref} className={buttonClasses("secondary")}>
            {homeLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
