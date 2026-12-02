import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/format";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";
type Icon = "arrow" | "external" | ReactNode;

/**
 * primary   = mint fill, ink text (the CTA voice: sentence case, weight 800)
 * secondary = outline pill, CAPS label (the pill voice)
 * ghost     = text link with a mint underline
 */
const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 ease-brand disabled:cursor-not-allowed disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary: "rounded-tag bg-mint font-extrabold tracking-[-0.01em] text-ink hover:bg-mint-600",
  secondary:
    "rounded-pill border-2 border-text-1 font-semibold uppercase tracking-[0.16em] text-text-1 hover:bg-surface-2",
  ghost:
    "rounded-tag font-semibold text-text-1 underline decoration-mint decoration-2 underline-offset-[0.3em] hover:text-mint",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { md: "min-h-12 px-6 text-body", sm: "min-h-10 px-4 text-label" },
  secondary: { md: "min-h-12 px-6 text-label", sm: "min-h-10 px-4 text-[0.75rem]" },
  ghost: { md: "min-h-12 px-1 text-body", sm: "min-h-10 px-1 text-label" },
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[variant][size], className);
}

function IconFor({ icon }: { icon?: Icon }) {
  if (!icon) return null;
  if (icon === "arrow") return <ArrowRight aria-hidden className="size-[1.1em] shrink-0" strokeWidth={2.5} />;
  if (icon === "external")
    return <ArrowUpRight aria-hidden className="size-[1.1em] shrink-0" strokeWidth={2.5} />;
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
