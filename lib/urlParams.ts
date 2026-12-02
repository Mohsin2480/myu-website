"use client";

/**
 * Writes filter state to the query string without a navigation, so filtered views can be
 * shared and survive a reload. Values equal to their default are removed from the URL.
 */
export function syncUrlParams(next: Record<string, string>, defaults: Record<string, string>) {
  const params = new URLSearchParams(window.location.search);
  for (const [k, v] of Object.entries(next)) {
    if (!v || v === defaults[k]) params.delete(k);
    else params.set(k, v);
  }
  const qs = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
}
