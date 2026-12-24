import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import mark from "@/public/brand/mark.png";
import type { TeamMember } from "@/lib/validators";
import { Badge } from "./Badge";
import { Card } from "./Card";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./icons";

/** `href` makes the whole card open the member's profile page; social links stay clickable on top. */
export function TeamCard({
  member,
  href,
  headingLevel: H = "h3",
}: {
  member: TeamMember;
  href?: string;
  headingLevel?: "h3" | "h4";
}) {
  const socials = [
    member.linkedin && { href: member.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    member.github && { href: member.github, label: "GitHub", Icon: GitHubIcon },
    member.instagram && { href: member.instagram, label: "Instagram", Icon: InstagramIcon },
    member.email && { href: `mailto:${member.email}`, label: "Email", Icon: Mail },
  ].filter(Boolean) as Array<{ href: string; label: string; Icon: typeof LinkedInIcon }>;

  return (
    <Card as="article" interactive={Boolean(href)} className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-square overflow-hidden border-b-[1.5px] border-line-cell bg-bg-deep">
        {member.photoUrl ? (
          <Image
            src={member.photoUrl}
            alt={`Photo of ${member.name}`}
            fill
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
            placeholder={member.photoBlur ? "blur" : "empty"}
            blurDataURL={member.photoBlur || undefined}
          />
        ) : (
          <div className="grid h-full place-items-center">
            <div aria-hidden className="absolute inset-0 texture [--m:1.5rem]" />
            <Image src={mark} alt="" aria-hidden className="relative size-16 opacity-60" sizes="64px" />
          </div>
        )}
        {member.isSample ? (
          <Badge variant="tag" className="absolute top-3 left-3">
            Sample
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <H className="text-subheading text-text-1">
          {href ? (
            // The ::after layer stretches the link over the whole card.
            <Link href={href} className="after:absolute after:inset-0 hover:underline">
              {member.name}
            </Link>
          ) : (
            member.name
          )}
        </H>
        <p className="t-label text-text-2">{member.role}</p>
        {member.bio ? <p className="text-label leading-normal text-text-2">{member.bio}</p> : null}
        {socials.length ? (
          <ul className="relative z-10 mt-auto flex gap-1 pt-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="grid size-11 place-items-center rounded-tag text-text-2 transition-colors hover:bg-surface-2 hover:text-mint"
                >
                  <Icon className="size-5" />
                  <span className="sr-only">
                    {member.name} on {label}
                    {href.startsWith("mailto:") ? "" : " (opens in a new tab)"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Card>
  );
}
