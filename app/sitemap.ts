import type { MetadataRoute } from "next";
import { getPublishedEvents, getVisibleTeam } from "@/lib/data";
import { teamProfilePath } from "@/lib/format";
import { getSiteUrl, navItems } from "@/lib/siteConfig";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const [events, team] = await Promise.all([getPublishedEvents(), getVisibleTeam()]);
  return [
    ...navItems.map((n) => ({
      url: `${base}${n.href === "/" ? "" : n.href}`,
      changeFrequency: n.href === "/events" ? ("daily" as const) : ("weekly" as const),
      priority: n.href === "/" ? 1 : 0.7,
    })),
    ...events.map((e) => ({
      url: `${base}/events/${e.slug}`,
      lastModified: e.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...team.flatMap((g) =>
      g.members
        .filter((m) => !m.isSample)
        .map((m) => ({
          url: `${base}${teamProfilePath(g.name, m.slug)}`,
          changeFrequency: "monthly" as const,
          priority: 0.4,
        })),
    ),
  ];
}
