import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/validators";
import { navItems, siteConfig } from "@/lib/siteConfig";
import { displayPhone, telHref } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { Lockup } from "@/components/ui/Lockup";
import { SocialLinks } from "./SocialLinks";
import { CurrentYear } from "./CurrentYear";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t-[1.5px] border-line-cell bg-bg-deep">
      <Container className="grid gap-10 py-[var(--m)] md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-5">
          <Lockup size="lg" />
          <p className="max-w-sm text-body text-text-2">{siteConfig.footerDescription}</p>
          <SocialLinks links={settings.links} />
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-4 t-label text-text-3">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-body text-text-2 hover:text-text-1 hover:underline hover:decoration-mint"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 t-label text-text-3">Contact</h2>
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href={`mailto:${settings.contact.email}`}
                className="inline-flex min-h-11 items-center gap-3 t-data text-label break-all text-text-1 hover:underline hover:decoration-mint"
              >
                <Mail aria-hidden className="size-5 flex-none text-mint" />
                {settings.contact.email}
              </a>
            </li>
            <li>
              <a
                href={telHref(settings.contact.phone)}
                className="inline-flex min-h-11 items-center gap-3 t-data text-label text-text-1 hover:underline hover:decoration-mint"
              >
                <Phone aria-hidden className="size-5 flex-none text-mint" />
                {displayPhone(settings.contact.phone)}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t-[1.5px] border-line-cell">
        <Container className="py-6">
          <p className="text-label text-text-3">
            © <CurrentYear /> AWS Student Builder Group • MYU
          </p>
        </Container>
      </div>
    </footer>
  );
}
