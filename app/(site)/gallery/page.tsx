import type { Metadata } from "next";
import { Images } from "lucide-react";
import { getSettings, getVisibleGallery } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Hl, SectionHeading } from "@/components/ui/SectionHeading";
import { Suspense } from "react";
import { GalleryBrowser, GalleryBrowserFromUrl } from "./GalleryBrowser";

const description = "Photos from AWS Student Builder Group MYU workshops, hackathons and meetups.";

export const metadata: Metadata = {
  title: "Gallery",
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery", title: "Gallery – AWS Student Builder Group MYU", description },
};

export default async function GalleryPage() {
  const [items, { albums, links }] = await Promise.all([getVisibleGallery(), getSettings()]);
  const usedAlbums = albums.filter((a) => items.some((i) => i.album === a));
  const extra = [...new Set(items.map((i) => i.album))].filter((a) => !albums.includes(a));
  const browserAlbums = [...usedAlbums, ...extra];
  const browserItems = items.map((i) => ({
    id: i.id,
    src: i.imageUrl,
    alt: i.caption || `Photo from ${i.album}`,
    caption: i.caption,
    blurDataUrl: i.blurDataUrl,
    width: i.width,
    height: i.height,
    album: i.album,
  }));

  return (
    <>
      <Section texture glow="left" labelledBy="gallery-title" className="pb-[var(--m)]!">
        <SectionHeading
          id="gallery-title"
          as="h1"
          size="display"
          eyebrow="Gallery"
          title={
            <>
              Built <Hl>together.</Hl>
            </>
          }
          description="Workshops, hackathons and meetups from the MYU chapter."
        />
      </Section>
      <Section className="pt-0!">
        {items.length === 0 ? (
          <Card className="flex flex-col items-start gap-4 p-8">
            <Images aria-hidden className="size-8 text-mint" />
            <h2 className="text-subheading">Photos are on the way</h2>
            <p className="max-w-prose text-body text-text-2">
              Our first event photos will appear here. Follow along on Instagram in the meantime.
            </p>
            <ButtonLink href={links.instagram} icon="external">
              Follow on Instagram
            </ButtonLink>
          </Card>
        ) : (
          <Suspense fallback={<GalleryBrowser albums={browserAlbums} items={browserItems} />}>
            <GalleryBrowserFromUrl albums={browserAlbums} items={browserItems} />
          </Suspense>
        )}
      </Section>
    </>
  );
}
