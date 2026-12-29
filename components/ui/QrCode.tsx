import { encodeQr, isFinderModule, type QrLevel } from "@/lib/qr";

const QUIET_ZONE = 4; // modules of white around the code, as the standard requires
const INSET = 0.08; // data modules are inset 8% (design language); finder patterns stay solid

/**
 * A QR code as plain SVG, drawn on the server. Square modules in `currentColor` on white.
 * Returns null if the text is too long to encode, so callers can fall back to the written link.
 */
export function QrCode({
  value,
  level = "M",
  className,
}: {
  value: string;
  level?: QrLevel;
  className?: string;
}) {
  let qr;
  try {
    qr = encodeQr(value, level);
  } catch {
    return null;
  }
  const { size, modules } = qr;
  const n = size + QUIET_ZONE * 2;
  const side = 1 - INSET * 2;
  let d = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!modules[y]![x]) continue;
      const px = x + QUIET_ZONE;
      const py = y + QUIET_ZONE;
      d += isFinderModule(x, y, size)
        ? `M${px} ${py}h1v1h-1z`
        : `M${px + INSET} ${py + INSET}h${side}v${side}h-${side}z`;
    }
  }
  return (
    <svg aria-hidden focusable="false" viewBox={`0 0 ${n} ${n}`} className={className}>
      <rect width={n} height={n} fill="#ffffff" />
      <path d={d} fill="currentColor" />
    </svg>
  );
}
