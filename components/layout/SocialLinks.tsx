import type { SiteSettings } from "@/lib/validators";
import { cn } from "@/lib/format";

function handle(href: string) {
  try {
    const u = new URL(href);
    const host = u.hostname.replace(/^www\./, "");
    if (host.endsWith("instagram.com")) {
      const name = u.pathname.split("/").filter(Boolean)[0];
      return name ? `@${name}` : host;
    }
    return host;
  } catch {
    return "";
  }
}
import { InstagramIcon, LinkedInIcon, MeetupIcon, WhatsAppIcon } from "@/components/ui/icons";

export function socialList(links: SiteSettings["links"]) {
  return [
    { label: "WhatsApp", href: links.whatsapp, Icon: WhatsAppIcon, note: "Community chat and event updates" },
    { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon, note: "Chapter news and recaps" },
    { label: "Instagram", href: links.instagram, Icon: InstagramIcon, note: "Photos and reels from events" },
    { label: "Meetup", href: links.meetup, Icon: MeetupIcon, note: "RSVP for every session" },
  ];
}

/** Round icon buttons (44 px) for WhatsApp, LinkedIn, Instagram and Meetup. */
export function SocialLinks({ links, className }: { links: SiteSettings["links"]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socialList(links).map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-11 place-items-center rounded-full border border-rule-strong text-ink transition-[border-color,background-color,color] duration-[var(--dur-fast)] hover:border-ink hover:bg-concrete"
          >
            <Icon className="size-5" />
            <span className="sr-only">{label} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Big list of the four channels with what each one is for. */
export function SocialList({ links, className }: { links: SiteSettings["links"]; className?: string }) {
  return (
    <ul className={cn("grid border-t border-rule sm:grid-cols-2", className)}>
      {socialList(links).map(({ label, href, Icon, note }) => (
        <li key={label} className="border-b border-rule sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 py-6"
          >
            <span className="grid size-14 flex-none place-items-center rounded-full bg-ink text-ground transition-[background-color,color] duration-[var(--dur)] group-hover:bg-mint group-hover:text-navy">
              <Icon className="size-6" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-subheading text-ink">{label}</span>
              <span className="text-small text-ink-2">{note}</span>
              <span className="truncate text-label font-semibold text-ink-3">{handle(href)}</span>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
