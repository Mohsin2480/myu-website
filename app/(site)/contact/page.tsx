import type { Metadata } from "next";
import contactArt from "@/public/brand/contact.webp";
import { getSettings } from "@/lib/data";
import { displayPhone, telHref } from "@/lib/format";
import { PageHero } from "@/components/sections/PageHero";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MeetupIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Sticker } from "@/components/ui/Sticker";
import { ContactForm } from "./ContactForm";

const description =
  "Contact AWS Student Builder Group MYU by email, phone, WhatsApp or the contact form. We usually reply within a few days.";

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Us – AWS Student Builder Group MYU", description },
};

export default async function ContactPage() {
  const { contact, links } = await getSettings();

  return (
    <>
      <PageHero
        id="contact-title"
        station="Contact"
        title="Contact us"
        lead="Questions about events, membership, partnerships or speaking at MYU? Write, call or message us on WhatsApp."
        aside={
          <Sticker
            src={contactArt}
            alt="Sticker of an open envelope with a CONTACT letter and a retro blue telephone"
            tilt={-4}
            sizes="(min-width: 1024px) 32vw, 70vw"
            priority
            entrance
            className="mx-auto w-full max-w-[20rem] lg:max-w-[24rem]"
          />
        }
      />

      <Container className="pb-[var(--section)]">
        <div className="grid gap-14 pl-[var(--rail)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section aria-labelledby="direct-title" className="flex flex-col gap-10">
            <div className="flex flex-col gap-2 border-t-4 border-ink pt-4">
              <h2 id="direct-title" className="text-subheading">
                Direct lines
              </h2>
              <p className="text-body text-ink-2">Tap to email or call.</p>
            </div>
            <dl className="flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <dt className="text-small font-bold text-ink-3">Email</dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-subheading font-extrabold break-words text-ink underline decoration-mint-ink decoration-[3px] underline-offset-[0.22em] transition-colors hover:decoration-ink"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-small font-bold text-ink-3">Phone</dt>
                <dd>
                  <a
                    href={telHref(contact.phone)}
                    className="t-data text-subheading font-extrabold text-ink underline decoration-mint-ink decoration-[3px] underline-offset-[0.22em] transition-colors hover:decoration-ink"
                  >
                    {displayPhone(contact.phone)}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.whatsapp} iconLeft={<WhatsAppIcon className="size-5" />}>
                WhatsApp Community
              </ButtonLink>
              <ButtonLink
                href={links.meetup}
                variant="secondary"
                iconLeft={<MeetupIcon className="size-5" />}
              >
                Meetup
              </ButtonLink>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-small font-bold text-ink-3">Follow</h3>
              <SocialLinks links={links} />
            </div>
          </section>

          <section aria-labelledby="form-title" className="rounded-lg bg-concrete p-6 md:p-10">
            <h2 id="form-title" className="text-heading">
              Send a message
            </h2>
            <p className="mt-3 mb-8 text-body text-ink-2">
              All fields are required. We reply to the email address you give us.
            </p>
            <ContactForm />
          </section>
        </div>
      </Container>
    </>
  );
}
