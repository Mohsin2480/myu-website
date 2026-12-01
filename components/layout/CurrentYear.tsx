import { cacheLife } from "next/cache";

/** The current year, refreshed daily (keeps the footer prerendered). */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
