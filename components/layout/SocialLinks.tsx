import type { SiteSettings } from "@/lib/validators";
import { cn } from "@/lib/format";
import { InstagramIcon, LinkedInIcon, MeetupIcon, WhatsAppIcon } from "@/components/ui/icons";

export function socialList(links: SiteSettings["links"]) {
  return [
    { label: "WhatsApp", href: links.whatsapp, Icon: WhatsAppIcon },
    { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: links.instagram, Icon: InstagramIcon },
    { label: "Meetup", href: links.meetup, Icon: MeetupIcon },
  ];
}

/** Icon buttons (44 px targets) for WhatsApp, LinkedIn, Instagram and Meetup. */
export function SocialLinks({
  links,
  withLabels,
  className,
}: {
  links: SiteSettings["links"];
  withLabels?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socialList(links).map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-11 items-center gap-3 rounded-tag border-[1.5px] border-line-cell text-text-1 transition-colors duration-150 hover:border-line-divider hover:bg-surface-2",
              withLabels ? "px-4" : "w-11 justify-center",
            )}
          >
            <Icon className="size-5 text-mint" />
            <span className={withLabels ? "t-label" : "sr-only"}>{label}</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
