import Link from "next/link";
import type { SiteSettings } from "@/lib/validators";
import { navItems, siteConfig } from "@/lib/siteConfig";
import { displayPhone, telHref } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Lockup } from "@/components/ui/Lockup";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CurrentYear } from "./CurrentYear";
import { SocialLinks } from "./SocialLinks";

/** The terminus sign: a navy panel that closes every page. */
export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="on-navy">
      <div className="wrap grid gap-12 pt-[var(--section)] pb-12 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="flex flex-col gap-6">
          <Lockup size="lg" onDark />
          <p className="max-w-sm text-body text-ink-2">{siteConfig.footerDescription}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href={settings.links.whatsapp}
              size="sm"
              iconLeft={<WhatsAppIcon className="size-4" />}
            >
              WhatsApp Community
            </ButtonLink>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 text-small font-bold text-ink-3">Pages</h2>
          <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-lead font-bold text-ink transition-colors hover:text-mint-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="mb-3 text-small font-bold text-ink-3">Write or call</h2>
            <ul className="flex flex-col">
              <li>
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="inline-flex min-h-11 items-center text-lead font-bold break-all text-ink underline decoration-navy-line decoration-2 underline-offset-4 transition-colors hover:decoration-mint"
                >
                  {settings.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={telHref(settings.contact.phone)}
                  className="inline-flex min-h-11 items-center t-data text-lead font-bold text-ink underline decoration-navy-line decoration-2 underline-offset-4 transition-colors hover:decoration-mint"
                >
                  {displayPhone(settings.contact.phone)}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-small font-bold text-ink-3">Follow</h2>
            <SocialLinks links={settings.links} />
          </div>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-navy-line py-6">
        <p className="text-small text-ink-3">
          © <CurrentYear /> AWS Student Builder Group • MYU
        </p>
      </div>
    </footer>
  );
}
