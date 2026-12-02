import type { CSSProperties } from "react";
import { cn } from "@/lib/format";

/**
 * The signature cells (design language 4.3), on whole grid modules (`--m`).
 * Purely decorative: always aria-hidden, never carries text.
 *
 *   fills:    3 to 12 per field (or one glyph + up to 3 accents)
 *   corner:   1 to 4 cells, one of them gradient
 */
export type CellKind = "mint" | "mint-600" | "teal" | "grad" | "surface" | "outline";
export type Cell = { c: number; r: number; w?: number; h?: number; kind: CellKind };

const kindClass: Record<CellKind, string> = {
  mint: "bg-mint",
  "mint-600": "bg-mint-600",
  teal: "bg-teal",
  grad: "bg-grad",
  surface: "bg-surface-1",
  outline: "border-[1.5px] border-line-cell",
};

const GLYPH_KIND: Record<string, CellKind | undefined> = {
  X: "mint",
  D: "mint-600",
  T: "teal",
  G: "grad",
  S: "surface",
  o: "outline",
};

/** Pixel glyphs from the design language library (4.4). */
export const glyphs = {
  deploy: ["..X..", ".XXX.", "XXXXX", "..G..", "..G..", "DDDDD"],
  hourglass: ["XXXXX", ".XXX.", "..G..", ".TTT.", "DDDDD"],
} as const;

export function glyphCells(rows: readonly string[], c0 = 0, r0 = 0): Cell[] {
  const out: Cell[] = [];
  rows.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      const kind = GLYPH_KIND[ch];
      if (kind) out.push({ c: c0 + c, r: r0 + r, kind });
    }),
  );
  return out;
}

const m = (n: number) => `calc(var(--m) * ${n})`;

export function Cells({
  cols,
  rows,
  cells,
  outlineField,
  className,
  style,
}: {
  cols: number;
  rows: number;
  cells: Cell[];
  /** Outlined block of cells drawn first: [col, row, width, height]. */
  outlineField?: [number, number, number, number];
  className?: string;
  style?: CSSProperties;
}) {
  const outline: Cell[] = [];
  if (outlineField) {
    const [c0, r0, w, h] = outlineField;
    for (let r = r0; r < r0 + h; r++)
      for (let c = c0; c < c0 + w; c++) outline.push({ c, r, kind: "outline" });
  }
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{ width: m(cols), height: m(rows), ...style }}
    >
      {[...outline, ...cells].map((cell, i) => (
        <div
          key={i}
          className={cn("absolute", kindClass[cell.kind])}
          style={{
            left: `calc(var(--m) * ${cell.c} - 0.75px)`,
            top: `calc(var(--m) * ${cell.r} - 0.75px)`,
            width: `calc(var(--m) * ${cell.w ?? 1} + 1.5px)`,
            height: `calc(var(--m) * ${cell.h ?? 1} + 1.5px)`,
          }}
        />
      ))}
    </div>
  );
}

/** Corner cluster: 1 to 4 cells, one gradient. Place in the corner opposite the main field. */
export function CornerCluster({
  position = "bottom-left",
  className,
}: {
  position?: "bottom-left" | "top-right" | "bottom-right";
  className?: string;
}) {
  const pos =
    position === "bottom-left"
      ? "bottom-0 left-0"
      : position === "bottom-right"
        ? "bottom-0 right-0"
        : "top-0 right-0";
  const cells: Cell[] =
    position === "bottom-left"
      ? [
          { c: 0, r: 1, kind: "grad" },
          { c: 1, r: 1, kind: "outline" },
          { c: 0, r: 0, kind: "outline" },
        ]
      : [
          { c: 1, r: 0, kind: "grad" },
          { c: 0, r: 0, kind: "outline" },
          { c: 1, r: 1, kind: "outline" },
        ];
  return <Cells cols={2} rows={2} cells={cells} className={cn(pos, className)} />;
}
