"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { navItems } from "@/lib/siteConfig";
import { cn } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

type Props = { meetupUrl: string; logo: React.ReactNode };

/** Reads the current path for the active link. Wrap in <Suspense> with <NavbarView pathname="" />. */
export function Navbar(props: Props) {
  return <NavbarView {...props} pathname={usePathname()} />;
}

export function NavbarView({ meetupUrl, logo, pathname }: Props & { pathname: string }) {
  // The menu remembers the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const menuId = useId();

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (active: boolean) =>
    cn(
      "t-label relative inline-flex min-h-11 items-center px-1 transition-colors duration-150",
      active
        ? "text-text-1 after:absolute after:inset-x-1 after:bottom-1 after:h-0.5 after:bg-mint"
        : "text-text-2 hover:text-text-1",
    );

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-line-cell bg-bg/90 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-3 lg:gap-6">
        <Link href="/" className="min-w-0 rounded-tag">
          {logo}
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-4">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={linkClass(active)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-1 sm:gap-2">
          <ButtonLink href={meetupUrl} size="sm" icon="arrow" className="hidden min-[360px]:inline-flex">
            Join us
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-tag text-text-1 xl:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </Container>

      <nav
        id={menuId}
        aria-label="Main mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t-[1.5px] border-line-cell bg-bg xl:hidden"
      >
        <Container as="ul" className="flex flex-col py-4">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href} className="border-b-[1.5px] border-line-cell last:border-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center gap-3 t-label",
                    active
                      ? "text-text-1 before:h-[1.25em] before:w-1.5 before:rounded-bar before:bg-mint"
                      : "text-text-2",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="pt-4 min-[360px]:hidden">
            <ButtonLink href={meetupUrl} icon="arrow" className="w-full">
              Join us
            </ButtonLink>
          </li>
        </Container>
      </nav>
    </header>
  );
}
