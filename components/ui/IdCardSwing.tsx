"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Swings the lanyard and card together like a pendulum on hover (mouse), tap (touch/pen)
 * or keyboard focus. The motion itself is CSS (transform only); this only starts it, picks the
 * direction from where the card was touched, and ignores new triggers until the swing settles.
 */
export function IdCardSwing({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function swing(dir: number) {
    const el = ref.current;
    if (!el || el.classList.contains("is-swinging")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.setProperty("--swing-dir", String(dir));
    el.classList.add("is-swinging");
  }

  // Entering or tapping the left half pushes the card to the right, and the other way round.
  const side = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientX < r.left + r.width / 2 ? -1 : 1;
  };

  return (
    <div
      ref={ref}
      className="idc-swing"
      onPointerEnter={(e) => e.pointerType === "mouse" && swing(side(e))}
      onPointerDown={(e) => e.pointerType !== "mouse" && swing(side(e))}
      onFocus={(e) => {
        // Keyboard: swing once when focus enters the card, not on every link inside it.
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) swing(1);
      }}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.classList.remove("is-swinging");
      }}
    >
      {children}
    </div>
  );
}
