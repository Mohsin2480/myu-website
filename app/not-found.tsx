import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ButtonLink } from "@/components/ui/Button";
import { Cells, glyphCells } from "@/components/ui/Cells";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Hl } from "@/components/ui/SectionHeading";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/* Question-mark pixel glyph (5×6), drawn with the design-language cell legend. */
const lostGlyph = [".XXX.", "X...X", "...X.", "..G..", ".....", "..D.."];

export default function NotFound() {
  return (
    <SiteChrome>
      <section aria-labelledby="nf-title" className="relative isolate overflow-hidden section-y">
        <div aria-hidden className="absolute inset-0 -z-10 texture" />
        <div aria-hidden className="absolute -top-40 -right-60 -z-10 size-[44rem] max-w-none glow-bg" />
        <Cells
          cols={7}
          rows={8}
          className="top-0 right-0 -z-10 hidden [--m:2rem] md:block"
          outlineField={[0, 0, 7, 8]}
          cells={glyphCells(lostGlyph, 1, 1)}
        />
        <Container className="flex flex-col gap-6">
          <Eyebrow>Error 404</Eyebrow>
          <h1 id="nf-title" className="text-display">
            Page not <Hl>found.</Hl>
          </h1>
          <p className="max-w-xl text-body text-text-2">
            This page doesn&apos;t exist or has moved. Check the link, or head back to the home page.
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
