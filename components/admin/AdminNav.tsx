"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ExternalLink,
  Images,
  Inbox,
  LayoutDashboard,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/format";

const items = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/events", label: "Events", Icon: CalendarDays },
  { href: "/admin/team", label: "Team", Icon: Users },
  { href: "/admin/gallery", label: "Gallery", Icon: Images },
  { href: "/admin/messages", label: "Inbox", Icon: Inbox },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

type Props = { logo: ReactNode; logoutSlot: ReactNode };

/** Reads the current path for the active link. Wrap in <Suspense> with <AdminNavView pathname="" />. */
export function AdminNav(props: Props) {
  return <AdminNavView {...props} pathname={usePathname()} />;
}

export function AdminNavView({ logo, logoutSlot, pathname }: Props & { pathname: string }) {
  // Remembers the path it was opened on, so navigating closes the menu.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  const active = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));

  const links = (
    <ul className="flex flex-col gap-1">
      {items.map(({ href, label, Icon }) => (
        <li key={href}>
          <Link
            href={href}
            aria-current={active(href) ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-tag px-3 text-body font-semibold transition-colors",
              active(href)
                ? "bg-surface-2 text-text-1 shadow-[inset_3px_0_0_var(--color-mint)]"
                : "text-text-2 hover:bg-surface-1 hover:text-text-1",
            )}
          >
            <Icon aria-hidden className={cn("size-5", active(href) ? "text-mint" : "text-text-3")} />
            {label}
          </Link>
        </li>
      ))}
      <li className="mt-4 border-t-[1.5px] border-line-cell pt-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-3 rounded-tag px-3 text-body text-text-2 hover:text-text-1"
        >
          <ExternalLink aria-hidden className="size-5 text-text-3" />
          View live site<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </li>
      <li>{logoutSlot}</li>
    </ul>
  );

  return (
    <>
      {/* mobile top bar */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b-[1.5px] border-line-cell bg-bg-deep px-4 lg:hidden">
        <Link href="/admin" className="rounded-tag">
          {logo}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="admin-mobile-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="grid size-11 place-items-center rounded-tag text-text-1"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <nav
        id="admin-mobile-nav"
        aria-label="Admin"
        hidden={!open}
        className="border-b-[1.5px] border-line-cell bg-bg-deep p-4 lg:hidden"
      >
        {links}
      </nav>

      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-64 flex-none flex-col gap-8 border-r-[1.5px] border-line-cell bg-bg-deep p-5 lg:flex">
        <Link href="/admin" className="rounded-tag">
          {logo}
        </Link>
        <nav aria-label="Admin">{links}</nav>
      </aside>
    </>
  );
}
