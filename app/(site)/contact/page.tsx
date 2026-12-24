import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import contactArt from "@/public/brand/contact.webp";
import { getSettings } from "@/lib/data";
import { displayPhone, telHref } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CornerCluster } from "@/components/ui/Cells";
import { Container } from "@/components/ui/Container";
import { MeetupIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { Eyebrow, Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ContactForm } from "./ContactForm";

const description =
  "Contact the AWS Student Builder Group MYU by email, telephone, WhatsApp or the contact form. We usually reply within a few days.";

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Us – AWS Student Builder Group MYU", description },
};

const inlineLink =
  "font-semibold text-text-1 underline decoration-mint decoration-2 underline-offset-4 hover:text-mint";

export default async function ContactPage() {
  const { contact, links } = await getSettings();

  return (
    <>
      <section aria-labelledby="contact-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:75%] [--ty:40%]" />
        <div aria-hidden className="absolute -top-48 -right-64 -z-10 size-[44rem] max-w-none glow-bg" />
        <CornerCluster className="-z-10" />
        <Container className="grid items-center gap-10 py-[calc(var(--m)*1.5)] md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-6">
            <Eyebrow>Contact us</Eyebrow>
            <h1 id="contact-title" className="text-display">
              Get in <Hl>touch.</Hl>
            </h1>
            <p className="max-w-xl text-body text-text-2">
              For enquiries about events, membership, partnerships or speaking opportunities at MYU, please
              contact us by email, telephone or WhatsApp, or use the form below.
            </p>
            <p className="max-w-xl text-body text-text-2">
              To sponsor the chapter or speak at its events, please apply through the{" "}
              <Link href="/sponsor" className={inlineLink}>
                sponsorship form
              </Link>{" "}
              or the{" "}
              <Link href="/speak" className={inlineLink}>
                speaker form
              </Link>
              .
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center gap-3 t-data text-body break-all text-text-1 hover:underline hover:decoration-mint"
                >
                  <Mail aria-hidden className="size-5 flex-none text-mint" />
                  <span className="sr-only">Email: </span>
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={telHref(contact.phone)}
                  className="inline-flex min-h-11 items-center gap-3 t-data text-body text-text-1 hover:underline hover:decoration-mint"
                >
                  <Phone aria-hidden className="size-5 flex-none text-mint" />
                  <span className="sr-only">Phone: </span>
                  {displayPhone(contact.phone)}
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.whatsapp} iconLeft={<WhatsAppIcon className="size-5" />}>
                Join on WhatsApp
              </ButtonLink>
              <ButtonLink
                href={links.meetup}
                variant="secondary"
                iconLeft={<MeetupIcon className="size-5" />}
              >
                Join on Meetup
              </ButtonLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm md:max-w-md">
            <Image
              src={contactArt}
              alt="Illustration of an open envelope with a CONTACT letter and a retro blue telephone"
              sizes="(min-width: 768px) 40vw, 80vw"
              className="h-auto w-full drop-shadow-[0_24px_48px_rgb(10_15_16/0.6)]"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
            />
          </div>
        </Container>
      </section>

      <Section tone="deep" labelledBy="form-title">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-8">
            <SectionHeading
              id="form-title"
              eyebrow="Message"
              size="heading"
              title={
                <>
                  Send us a <Hl>message</Hl>
                </>
              }
              description="All fields are required. We will reply to the email address you provide."
            />
            <div className="flex flex-col gap-3">
              <h3 className="t-label text-text-3">Follow us</h3>
              <SocialLinks links={links} />
            </div>
          </div>
          <Card className="p-6 md:p-8">
            <ContactForm />
          </Card>
        </div>
      </Section>
    </>
  );
}
