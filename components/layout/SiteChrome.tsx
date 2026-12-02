import { Suspense, type ReactNode } from "react";
import { getSettings } from "@/lib/data";
import { Lockup } from "@/components/ui/Lockup";
import { AnnouncementBanner } from "./AnnouncementBanner";
import { Footer } from "./Footer";
import { Navbar, NavbarView } from "./Navbar";

/** Banner, navbar, main landmark and footer shared by every public page (and the 404). */
export async function SiteChrome({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-mint px-5 py-3 font-bold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AnnouncementBanner announcement={settings.announcement} />
      <Suspense fallback={<NavbarView pathname="" meetupUrl={settings.links.meetup} logo={<Lockup />} />}>
        <Navbar meetupUrl={settings.links.meetup} logo={<Lockup />} />
      </Suspense>
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer settings={settings} />
    </>
  );
}
