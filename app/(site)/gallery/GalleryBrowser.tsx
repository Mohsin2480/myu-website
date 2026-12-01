"use client";

import { useState } from "react";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { ImageGrid, type GridImage } from "@/components/ui/ImageGrid";

export function GalleryBrowser({
  albums,
  items,
}: {
  albums: string[];
  items: Array<GridImage & { album: string }>;
}) {
  const [album, setAlbum] = useState("All");
  const shown = album === "All" ? items : items.filter((i) => i.album === album);
  return (
    <div className="flex flex-col gap-8">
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
