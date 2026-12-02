"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { navItems } from "@/lib/siteConfig";
import { cn } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

type Props = { meetupUrl: string; logo: React.ReactNode };

/** Reads the current path for the active link. Wrap in <Suspense> with <NavbarView pathname="" />. */
export function Navbar(props: Props) {
  return <NavbarView {...props} pathname={usePathname()} />;
}

/**
 * Header: logo, the six pages, the one filled action. On phones the menu opens as a route
 * strip: every page is a station on a vertical line, the current one filled.
 */
export function NavbarView({ meetupUrl, logo, pathname }: Props & { pathname: string }) {
  // The menu remembers the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ground">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" className="min-w-0 rounded-sm">
          {logo}
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-11 items-center rounded-full px-3.5 text-small font-bold transition-colors duration-[var(--dur-fast)]",
                      "after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-[3px] after:origin-left after:rounded-full after:bg-mint after:transition-transform after:duration-[var(--dur)] after:ease-out",
                      active
                        ? "text-ink after:scale-x-100"
                        : "text-ink-2 after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-2">
          <span className="hidden sm:block">
            <ButtonLink href={meetupUrl} size="sm" icon="arrow">
              Community
            </ButtonLink>
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-concrete lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label="Main mobile"
        data-open={open || undefined}
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-rule bg-ground lg:hidden"
      >
        <div className="relative wrap py-8">
          <span
            aria-hidden
            className="absolute top-12 bottom-24 left-[calc(var(--gutter)+0.625rem-2px)] w-1 origin-top rounded-full bg-rule motion-safe:animate-[line-draw_420ms_var(--ease-out)_both]"
          />
          <ul className="relative flex flex-col">
            {navItems.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li
                  key={item.href}
                  className="motion-safe:animate-arrive"
                  style={{ animationDelay: `${60 + i * 45}ms` }}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-16 items-center gap-5 py-2 text-heading text-ink"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "size-5 flex-none rounded-full shadow-[0_0_0_4px_var(--color-ground),inset_0_0_0_4px_var(--color-ink)]",
                        active ? "bg-mint" : "bg-ground",
                      )}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 pl-10 sm:hidden">
            <ButtonLink href={meetupUrl} icon="arrow" className="w-full">
              Community
            </ButtonLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
