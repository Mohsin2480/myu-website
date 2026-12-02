"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { LinkedInIcon, WhatsAppIcon } from "./icons";

const btn =
  "inline-flex h-11 items-center gap-2 rounded-full border border-rule-strong px-4 text-small font-bold text-ink transition-colors duration-[var(--dur-fast)] hover:border-ink hover:bg-concrete";

const noopSubscribe = () => () => {};

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(
    noopSubscribe,
    () => "share" in navigator,
    () => false,
  );

  const enc = encodeURIComponent;
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-small font-bold text-ink-3">Share this event</h2>
      <ul className="flex flex-wrap gap-2">
        {canShare ? (
          <li>
            <button
              type="button"
              className={btn}
              onClick={() => navigator.share({ title, url }).catch(() => {})}
            >
              <Share2 aria-hidden className="size-4 text-mint-ink" /> Share
            </button>
          </li>
        ) : null}
        <li>
          <a
            className={btn}
            href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="size-4 text-mint-ink" /> WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a
            className={btn}
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon className="size-4 text-mint-ink" /> LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <button
            type="button"
            className={btn}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(url);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              } catch {
                /* clipboard blocked: nothing to do */
              }
            }}
          >
            {copied ? (
              <Check aria-hidden className="size-4 text-mint-ink" />
            ) : (
              <Link2 aria-hidden className="size-4 text-mint-ink" />
            )}
            <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
