import { ArrowUpRight } from "lucide-react";
import { cn, displayLink } from "@/lib/format";

/**
 * Design-language CTA bar: mint block, ink text, the action (verb first) on the left and the
 * link in mono on the right. Opens external links in a new tab.
 */
export function CtaBar({ href, action, className }: { href: string; action: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-mint px-6 py-4 text-ink transition-colors duration-150 hover:bg-mint-600 md:min-h-20 md:px-8",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 text-subheading font-extrabold tracking-[-0.01em]">
        {action}
        <ArrowUpRight aria-hidden className="size-[1.1em]" strokeWidth={2.75} />
      </span>
      <span className="t-data text-label">{displayLink(href)}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
