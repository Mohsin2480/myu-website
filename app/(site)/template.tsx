import { ViewTransition } from "react";

/**
 * Templates remount on every navigation, so this boundary enters and exits only when the page
 * changes (a crossfade). Form actions and other in-page updates don't animate.
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
