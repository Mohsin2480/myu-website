"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { ImageGrid, type GridImage } from "@/components/ui/ImageGrid";
import { syncUrlParams } from "@/lib/urlParams";

type Props = { albums: string[]; items: Array<GridImage & { album: string }> };

/** Reads the initial album from the URL (?album=Workshops). */
export function GalleryBrowserFromUrl(props: Props) {
  const album = useSearchParams().get("album");
  return <GalleryBrowser {...props} initialAlbum={album && props.albums.includes(album) ? album : "All"} />;
}

export function GalleryBrowser({ albums, items, initialAlbum = "All" }: Props & { initialAlbum?: string }) {
  const [album, setAlbumState] = useState(initialAlbum);
  const setAlbum = (v: string) => {
    setAlbumState(v);
    syncUrlParams({ album: v }, { album: "All" });
  };
  const shown = album === "All" ? items : items.filter((i) => i.album === album);
  return (
    <div className="flex flex-col gap-8 border-t border-rule pt-8">
      {albums.length > 1 ? (
        <FilterTabs
          label="Filter by album"
          options={["All", ...albums].map((a) => ({
            value: a,
            label: a,
            count: a === "All" ? items.length : items.filter((i) => i.album === a).length,
          }))}
          value={album}
          onChange={setAlbum}
        />
      ) : null}
      <ImageGrid key={album} images={shown} />
    </div>
  );
}
