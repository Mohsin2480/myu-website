import type { Metadata } from "next";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { Mail } from "lucide-react";
import mark from "@/public/brand/mark.png";
import { getVisibleTeam, getVisibleTeamMember } from "@/lib/data";
import { slugify, teamProfilePath } from "@/lib/format";
import { siteConfig } from "@/lib/siteConfig";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/icons";

const PLACEHOLDER = "__placeholder__";

// The page awaits params before streaming so unknown or hidden members get a real 404 status.
// New members are rendered on first visit, then cached (ISR).
export const instant = false;

export async function generateStaticParams() {
  const groups = await getVisibleTeam();
  const params = groups.flatMap((g) => g.members.map((m) => ({ group: slugify(g.name), member: m.slug })));
  // Cache Components needs at least one param to validate the route at build time.
  return params.length ? params : [{ group: PLACEHOLDER, member: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/team/[group]/[member]">): Promise<Metadata> {
  const { member: slug } = await params;
  const found = await getVisibleTeamMember(slug);
  if (!found) return { title: "Team member not found", robots: { index: false } };
  const { member, groupName } = found;
  const path = teamProfilePath(groupName, member.slug);
  const description = member.bio || `${member.role}, ${siteConfig.name}.`;
  const images = member.photoUrl ? [{ url: member.photoUrl, alt: `Photo of ${member.name}` }] : undefined;
  return {
    title: `${member.name} – ${member.role}`,
    description,
    alternates: { canonical: path },
    robots: member.isSample ? { index: false } : undefined,
    openGraph: {
      type: "profile",
      url: path,
      title: `${member.name} – ${siteConfig.name}`,
      description,
      ...(images ? { images } : {}),
    },
  };
}

export default async function TeamMemberPage({ params }: PageProps<"/team/[group]/[member]">) {
  const { group, member: slug } = await params;
  const found = slug === PLACEHOLDER ? null : await getVisibleTeamMember(slug);
  if (!found) notFound();
  const { member, groupName } = found;

  // The member is found by the last part of the link alone, so printed QR codes keep working
  // after a group is renamed or the member moves group. Send them to the current address.
  const path = teamProfilePath(groupName, member.slug);
  if (group !== slugify(groupName)) redirect(path);

  const links = [
    member.linkedin && { href: member.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    member.github && { href: member.github, label: "GitHub", Icon: GitHubIcon },
    member.instagram && { href: member.instagram, label: "Instagram", Icon: InstagramIcon },
    member.email && { href: `mailto:${member.email}`, label: "Email", Icon: Mail },
  ].filter(Boolean) as Array<{ href: string; label: string; Icon: typeof LinkedInIcon }>;

  return (
    <article className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 texture" />
      <Container className="grid gap-10 section-y md:grid-cols-[minmax(0,22rem)_1fr] md:items-center lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-tile border-[1.5px] border-line-cell bg-bg-deep">
          {member.photoUrl ? (
            <Image
              src={member.photoUrl}
              alt={`Photo of ${member.name}`}
              fill
              sizes="(min-width: 768px) 352px, 100vw"
              className="object-cover"
              loading="eager"
              fetchPriority="high"
              placeholder={member.photoBlur ? "blur" : "empty"}
              blurDataURL={member.photoBlur || undefined}
            />
          ) : (
            <div className="grid h-full place-items-center">
              <div aria-hidden className="absolute inset-0 texture [--m:1.5rem]" />
              <Image src={mark} alt="" aria-hidden className="relative size-24 opacity-60" sizes="96px" />
            </div>
          )}
          {member.isSample ? (
            <Badge variant="tag" className="absolute top-3 left-3">
              Sample
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-col gap-6">
          <Eyebrow>
            {groupName} · {siteConfig.shortName}
          </Eyebrow>
          <div className="flex flex-col gap-3">
            <h1 className="text-title text-balance">{member.name}</h1>
            <p className="t-label text-text-2">{member.role}</p>
          </div>
          {member.bio ? <p className="max-w-prose text-body text-text-2">{member.bio}</p> : null}
          {links.length ? (
            <ul aria-label={`${member.name}'s links`} className="flex flex-wrap gap-3">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <ButtonLink href={href} variant="secondary" iconLeft={<Icon className="size-5" />}>
                    {label}
                  </ButtonLink>
                </li>
              ))}
            </ul>
          ) : null}
          <div>
            <ButtonLink href="/team" variant="ghost" icon="arrow">
              Meet the whole team
            </ButtonLink>
          </div>
        </div>
      </Container>
    </article>
  );
}
