import { slugify, teamProfilePath } from "./format";
import type { TeamMember } from "./validators";

/**
 * Turns the team (managed in Admin › Team) into one flat, ordered list of ID cards.
 * The Team page renders every card from this list, so a member added in the admin panel
 * is one more entry here and one more card on the page.
 */

export type IdCardLink = {
  kind: "linkedin" | "github" | "instagram" | "email";
  label: string;
  href: string;
};

export type IdCardData = {
  key: string;
  name: string;
  role: string;
  /** Group label printed on the card, e.g. "Core Team". */
  team: string;
  photo: { src: string; blur?: string } | null;
  /** MYU-001, MYU-002, … in page order. Sample cards show "SAMPLE". */
  memberId: string;
  /** Profile page (also the QR code target for printed cards). */
  href: string;
  links: IdCardLink[];
  isSample: boolean;
  /** The rod (row group) the card hangs on. */
  rod: { id: string; title: string };
};

export type TeamRod = { id: string; title: string; cards: IdCardData[] };

type Group = { id: string; name: string; members: TeamMember[] };

const LEADER_ROD = "__leader";

/** "Leader", "Lead", "Chapter Lead", "Co-Leader", … (whole role only, so "Design Lead" stays with their team). */
const LEADER_ROLE = /^(?:co[-\s]?)?(?:chapter\s+|group\s+|club\s+)?lead(?:er)?$/i;

export function isLeaderRole(role: string) {
  return LEADER_ROLE.test(role.trim());
}

function isCoreGroup(g: Group) {
  return g.id === "core" || slugify(g.name) === "core-team";
}

function linksOf(m: TeamMember): IdCardLink[] {
  const links: IdCardLink[] = [];
  if (m.linkedin) links.push({ kind: "linkedin", label: "LinkedIn", href: m.linkedin });
  if (m.github) links.push({ kind: "github", label: "GitHub", href: m.github });
  if (m.instagram) links.push({ kind: "instagram", label: "Instagram", href: m.instagram });
  if (m.email) links.push({ kind: "email", label: "Email", href: `mailto:${m.email}` });
  return links;
}

/**
 * Order: leader(s) on their own rod, then Core Team, then the other groups in the order set in
 * Admin › Settings › Team groups. Within a group, the admin order is kept.
 */
export function buildIdCards(groups: Group[]): IdCardData[] {
  const all = groups.flatMap((g) => g.members.map((m) => ({ m, g })));
  const leaders = all.filter(({ m }) => isLeaderRole(m.role));
  const others = all.filter(({ m }) => !isLeaderRole(m.role));
  const core = groups.find(isCoreGroup);
  const groupOrder = core ? [core, ...groups.filter((g) => g !== core)] : groups;

  const ordered = [
    ...leaders.map((x) => ({
      ...x,
      rod: { id: LEADER_ROD, title: leaders.length > 1 ? "Leaders" : "Leader" },
    })),
    ...groupOrder.flatMap((g) =>
      others.filter((x) => x.g.id === g.id).map((x) => ({ ...x, rod: { id: g.id, title: g.name } })),
    ),
  ];

  let n = 0;
  return ordered.map(({ m, g, rod }) => ({
    key: m.id,
    name: m.name,
    role: m.role,
    team: g.name,
    photo: m.photoUrl ? { src: m.photoUrl, blur: m.photoBlur || undefined } : null,
    memberId: m.isSample ? "SAMPLE" : `MYU-${String(++n).padStart(3, "0")}`,
    href: teamProfilePath(g.name, m.slug),
    links: linksOf(m),
    isSample: m.isSample,
    rod,
  }));
}

/** Splits the flat list into rods, keeping the list order. */
export function groupIntoRods(cards: IdCardData[]): TeamRod[] {
  const rods: TeamRod[] = [];
  for (const card of cards) {
    const last = rods.at(-1);
    if (last && last.id === card.rod.id) last.cards.push(card);
    else rods.push({ ...card.rod, cards: [card] });
  }
  return rods;
}

const HONORIFIC = /^(?:dr|prof|engr|mr|mrs|ms)\.?$/i;

/** "Mohsin Iftikhar" → bold "Mohsin", light "Iftikhar". Titles stay with the first name ("Dr. Ali" / "Khan"). */
export function splitName(name: string): { first: string; rest: string } {
  const words = name.trim().split(/\s+/);
  let i = 0;
  while (i < words.length - 1 && HONORIFIC.test(words[i]!)) i++;
  return { first: words.slice(0, i + 1).join(" "), rest: words.slice(i + 1).join(" ") };
}

/** Two letters for the photo placeholder: first and last name, ignoring titles. */
export function initials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => !HONORIFIC.test(w));
  const pick = (w?: string) => (w ? (Array.from(w)[0] ?? "") : "");
  const letters = words.length > 1 ? pick(words[0]) + pick(words.at(-1)) : pick(words[0]);
  return letters.toUpperCase() || "?";
}
