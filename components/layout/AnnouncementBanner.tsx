import { ArrowRight } from "lucide-react";
import type { SiteSettings } from "@/lib/validators";

/** Admin-controlled service announcement at the very top of every public page. */
export function AnnouncementBanner({ announcement }: { announcement: SiteSettings["announcement"] }) {
  if (!announcement.enabled || !announcement.text) return null;
  const external = /^https?:\/\//.test(announcement.linkUrl);
  return (
    <div role="region" aria-label="Announcement" className="bg-mint text-navy">
      <div className="wrap flex min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2 text-center">
        <p className="flex items-center gap-2 text-small font-bold">
          <span aria-hidden className="size-2 rounded-full bg-navy" />
          {announcement.text}
        </p>
        {announcement.linkUrl ? (
          <a
            href={announcement.linkUrl}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex min-h-8 items-center gap-1 text-small font-extrabold underline decoration-2 underline-offset-4 [--focus:var(--color-navy)]"
          >
            {announcement.linkLabel || "Learn more"}
            <ArrowRight aria-hidden className="size-4" strokeWidth={2.5} />
            {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
          </a>
        ) : null}
      </div>
    </div>
  );
}
