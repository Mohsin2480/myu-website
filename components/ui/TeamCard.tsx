import Image from "next/image";
import { Mail } from "lucide-react";
import mark from "@/public/brand/mark.png";
import type { TeamMember } from "@/lib/validators";
import { Badge } from "./Badge";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./icons";

/** Portrait, name, role, short bio and links. Open layout: no box around it. */
export function TeamCard({
  member,
  headingLevel: H = "h3",
}: {
  member: TeamMember;
  headingLevel?: "h3" | "h4";
}) {
  const socials = [
    member.linkedin && { href: member.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    member.github && { href: member.github, label: "GitHub", Icon: GitHubIcon },
    member.instagram && { href: member.instagram, label: "Instagram", Icon: InstagramIcon },
    member.email && { href: `mailto:${member.email}`, label: "Email", Icon: Mail },
  ].filter(Boolean) as Array<{ href: string; label: string; Icon: typeof LinkedInIcon }>;

  return (
    <article className="group flex h-full flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-concrete">
        {member.photoUrl ? (
          <Image
            src={member.photoUrl}
            alt={`Photo of ${member.name}`}
            fill
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            placeholder={member.photoBlur ? "blur" : "empty"}
            blurDataURL={member.photoBlur || undefined}
          />
        ) : (
          <div className="grid h-full place-items-center">
            <span className="grid size-20 place-items-center rounded-lg bg-navy">
              <Image src={mark} alt="" aria-hidden className="size-12" sizes="48px" />
            </span>
          </div>
        )}
        {member.isSample ? (
          <Badge variant="alert" className="absolute top-3 left-3">
            Sample
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <H className="text-subheading text-ink">{member.name}</H>
        <p className="text-small font-bold text-mint-ink">{member.role}</p>
        {member.bio ? <p className="mt-1 text-small text-ink-2">{member.bio}</p> : null}
        {socials.length ? (
          <ul className="mt-auto flex gap-1 pt-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="grid size-11 place-items-center rounded-full text-ink-2 transition-colors hover:bg-concrete hover:text-ink"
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
    </article>
  );
}
