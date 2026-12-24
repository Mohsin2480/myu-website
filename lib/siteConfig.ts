/**
 * Global site information. Every link, email and phone number on the site reads from here.
 * Admins can override email, phone and links from /admin/settings; these are the defaults.
 */
export const siteConfig = {
  name: "AWS Student Builder Group MYU",
  shortName: "AWS SBG MYU",
  /** Assumed from the Meetup URL. Change here if the university name differs. */
  universityName: "Muslim Youth University",
  universityShort: "MYU",
  description:
    "The official AWS student community at Muslim Youth University, offering hands-on cloud and AI labs, AWS certification preparation and sessions with industry experts.",
  footerDescription:
    "The official student-led AWS community at Muslim Youth University, offering hands-on labs, certification preparation and technical events.",
  email: "awssbgmyu@gmail.com",
  phone: "03228011414",
  links: {
    meetup: "https://www.meetup.com/aws-sbg-at-muslim-youth-university/",
    whatsapp: "https://chat.whatsapp.com/K1Apv4qPphm21H7bYpgQLW",
    linkedin: "https://www.linkedin.com/company/aws-student-builder-group-myu",
    instagram: "https://www.instagram.com/awssbgmyu/",
    builderCenter: "https://builder.aws.com?inviteId=265f2c54-a546-4e97-889f-027f17e25645",
  },
  /** Event times are entered and shown in Pakistan time (no daylight saving). */
  timeZone: "Asia/Karachi",
  utcOffset: "+05:00",
  defaultAlbums: ["Workshops", "Hackathons", "Meetups", "Socials"],
  defaultTeamGroups: ["Faculty Advisor / Mentors", "Chapter Leads", "Core Team", "Members/Volunteers"],
} as const;

export type SiteLinks = { [K in keyof typeof siteConfig.links]: string };

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/community", label: "Community" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/sponsor", label: "Sponsor" },
  { href: "/speak", label: "Speak" },
  { href: "/contact", label: "Contact us" },
] as const;

/** Absolute site URL for canonical links, sitemap and Open Graph. */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
