import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";
type Icon = "arrow" | "external" | ReactNode;

/**
 * primary   = the one filled action: line mint with navy text
 * secondary = outlined pill in the local ink
 * ghost     = underlined text action
 * Arrows only where the spec's copy carries one, or for links that leave the site.
 */
const base =
  "group/btn inline-flex select-none items-center justify-center gap-2 whitespace-nowrap pt-[0.12em] font-bold transition-[background-color,color,border-color,transform] duration-[var(--dur-fast)] ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-mint text-navy hover:bg-mint-press",
  secondary: "rounded-full border-2 border-ink text-ink hover:bg-concrete",
  ghost:
    "rounded-xs text-ink underline decoration-mint-ink decoration-2 underline-offset-[0.35em] hover:decoration-ink",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { md: "h-12 px-6 text-body", sm: "h-10 px-4 text-small" },
  secondary: { md: "h-12 px-6 text-body", sm: "h-10 px-4 text-small" },
  ghost: { md: "min-h-12 px-0.5 text-body", sm: "min-h-10 px-0.5 text-small" },
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[variant][size], className);
}

function IconFor({ icon }: { icon?: Icon }) {
  if (!icon) return null;
  if (icon === "arrow")
    return (
      <ArrowRight
        aria-hidden
        className="size-[1.1em] shrink-0 transition-transform duration-[var(--dur)] ease-out group-hover/btn:translate-x-0.5"
        strokeWidth={2.5}
      />
    );
  if (icon === "external")
    return (
      <ArrowUpRight
        aria-hidden
        className="size-[1.1em] shrink-0 transition-transform duration-[var(--dur)] ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        strokeWidth={2.5}
      />
    );
  return (
    <span aria-hidden className="inline-flex shrink-0">
      {icon}
    </span>
  );
}

type Common = { variant?: Variant; size?: Size; icon?: Icon; iconLeft?: ReactNode; className?: string };

export function ButtonLink({
  href,
  external,
  variant,
  size,
  icon,
  iconLeft,
  className,
  children,
  ...rest
}: Common & { href: string; external?: boolean; children: ReactNode } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href"
  >) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  const content = (
    <>
      {iconLeft ? (
        <span aria-hidden className="inline-flex shrink-0">
          {iconLeft}
        </span>
      ) : null}
      <span>{children}</span>
      <IconFor icon={icon} />
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  const cls = buttonClasses(variant, size, className);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {content}
      </a>
    );
  }
  if (/^(mailto|tel):/.test(href) || rest.download !== undefined) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export function Button({
  variant,
  size,
  icon,
  iconLeft,
  className,
  children,
  type = "button",
  ...rest
}: Common & ComponentPropsWithoutRef<"button">) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {iconLeft ? (
        <span aria-hidden className="inline-flex shrink-0">
          {iconLeft}
        </span>
      ) : null}
      {children}
      <IconFor icon={icon} />
    </button>
  );
}
