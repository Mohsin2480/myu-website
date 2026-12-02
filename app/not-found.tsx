import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteChrome>
      <section aria-labelledby="nf-title" className="section-y">
        <Container className="flex flex-col gap-8">
          {/* the line runs out: track, then a gap, then a stop that isn't there */}
          <svg aria-hidden viewBox="0 0 320 40" className="h-10 w-80 max-w-full">
            <path d="M6 20 H170" stroke="#1ee37b" strokeWidth="8" strokeLinecap="round" />
            <circle cx="190" cy="20" r="12" fill="#0b1d2e" />
            <circle cx="190" cy="20" r="5" fill="#1ee37b" />
            <path
              d="M220 20 H314"
              stroke="#d8dfdc"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="2 18"
            />
          </svg>
          <h1 id="nf-title" className="max-w-[14ch] text-display">
            This stop isn’t on the line.
          </h1>
          <p className="max-w-xl text-lead text-ink-2">
            The page doesn’t exist or has moved. Check the link, or head back to the start.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/" icon="arrow">
              Back to home
            </ButtonLink>
            <ButtonLink href="/events" variant="secondary">
              See events
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteChrome>
  );
}
