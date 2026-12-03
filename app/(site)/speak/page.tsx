import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { siteConfig } from "@/lib/siteConfig";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Cells, CornerCluster } from "@/components/ui/Cells";
import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { SpeakerForm } from "./SpeakerForm";

const description =
  "Apply to speak at AWS Student Builder Group MYU events. The chapter welcomes AWS-certified professionals, cloud architects, DevOps and AI practitioners, recruiters and alumni.";

export const metadata: Metadata = {
  title: "Speak at Our Events",
  description,
  alternates: { canonical: "/speak" },
  openGraph: { url: "/speak", title: "Speak at Our Events – AWS Student Builder Group MYU", description },
};

/* Session formats shown in the hero card. */
const formats = ["Talks", "Hands-on workshops", "Panel discussions", "In person or online"];

export default async function SpeakPage() {
  const { contact } = await getSettings();

  return (
    <>
      <section aria-labelledby="speak-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:70%] [--ty:40%]" />
        <div aria-hidden className="absolute -top-40 -right-60 -z-10 size-[46rem] max-w-none glow-bg" />
        <Cells
          cols={3}
          rows={2}
          className="top-0 right-0 -z-10 hidden md:block"
          outlineField={[0, 0, 3, 2]}
          cells={[
            { c: 2, r: 1, kind: "mint" },
            { c: 1, r: 0, kind: "grad" },
            { c: 0, r: 1, kind: "teal" },
          ]}
        />
        <CornerCluster className="-z-10" />
        <Container className="grid items-center gap-10 py-[calc(var(--m)*1.5)] md:grid-cols-[1.2fr_1fr] md:py-[calc(var(--m)*2)]">
          <div className="flex flex-col gap-6">
            <Eyebrow>Speak at our events</Eyebrow>
            <h1 id="speak-title" className="text-display text-balance">
              Share your <Hl>expertise.</Hl>
            </h1>
            <p className="max-w-xl text-body text-pretty text-text-2">
              The chapter welcomes AWS-certified professionals, cloud architects, DevOps and AI practitioners,
              recruiters and alumni who wish to share their experience with students at{" "}
              {siteConfig.universityName}. Speakers may deliver a talk, lead a hands-on workshop or join a
              panel discussion, in person or online.
            </p>
            <div>
              <ButtonLink href="#apply" icon="arrow">
                Apply to speak
              </ButtonLink>
            </div>
          </div>
          <Card className="flex flex-col gap-6 p-6 md:p-8">
            <h2 className="t-label text-text-3">Session formats</h2>
            <CheckList items={formats} />
          </Card>
        </Container>
      </section>

      <Section id="apply" tone="deep" labelledBy="apply-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading
              id="apply-title"
              eyebrow="Application"
              size="heading"
              title={
                <>
                  Apply to <Hl>speak</Hl>
                </>
              }
              description="Fields marked optional may be left blank. The chapter team will reply to the email address you provide."
            />
            <p className="text-body text-text-2">
              Prefer email? Write to{" "}
              <a
                href={`mailto:${contact.email}`}
                className="t-data break-words text-text-1 underline decoration-mint decoration-2 underline-offset-4 hover:text-mint"
              >
                {contact.email}
              </a>
              .
            </p>
          </div>
          <Card className="p-6 md:p-8">
            <SpeakerForm contactEmail={contact.email} />
          </Card>
        </div>
      </Section>
    </>
  );
}
