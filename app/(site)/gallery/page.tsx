import type { Metadata } from "next";
import { getSettings, getVisibleGallery } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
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
      <PageHero
        id="gallery-title"
        station="Gallery"
        title="Gallery"
        lead="Workshops, hackathons and meetups from the MYU chapter."
      />
      <Container className="pb-[var(--section)]">
        <div className="pl-[var(--rail)]">
          {items.length === 0 ? (
            <div className="flex flex-col items-start gap-5 border-t border-rule py-14">
              <h2 className="text-heading">Photos are on the way</h2>
              <p className="max-w-prose text-lead text-ink-2">
                Photos from our first events will appear here. Follow along on Instagram in the meantime.
              </p>
              <ButtonLink href={links.instagram} icon="external">
                Follow on Instagram
              </ButtonLink>
            </div>
          ) : (
            <Suspense fallback={<GalleryBrowser albums={browserAlbums} items={browserItems} />}>
              <GalleryBrowserFromUrl albums={browserAlbums} items={browserItems} />
            </Suspense>
          )}
        </div>
      </Container>
    </>
  );
}
