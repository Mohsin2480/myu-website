// One-off asset tool: removes the baked-in checkerboard / white background from the
// sticker illustrations, then redraws a clean white sticker border so dark artwork
// (like the AWS wordmark) stays readable on the dark site background.
// Usage: node scripts/cutout.mjs <in.jpg> <out.png> [preview.png] [--seed=x,y ...]
// --seed marks extra background points (source px) inside enclosed holes.
import sharp from "sharp";

const args = process.argv.slice(2);
const seeds = args.filter((a) => a.startsWith("--seed=")).map((a) => a.slice(7).split(",").map(Number));
const [input, output, preview] = args.filter((a) => !a.startsWith("--"));
if (!input || !output) {
  console.error("Usage: node scripts/cutout.mjs <in> <out.png> [preview.png]");
  process.exit(1);
}

const BORDER = 10; // sticker border width in px (source is 1024 px)

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const N = w * h;

const neutral = (k) => {
  const i = k * 4;
  const r = data[i],
    g = data[i + 1],
    b = data[i + 2];
  return { min: Math.min(r, g, b), max: Math.max(r, g, b) };
};
// Background-like: near-white, or the light grey of the fake checkerboard.
const bgLike = new Uint8Array(N);
const checkerGrey = new Uint8Array(N);
for (let k = 0; k < N; k++) {
  const { min, max } = neutral(k);
  if (max - min > 14) continue;
  if (min >= 180) bgLike[k] = 1; // white, checker grey and the blended seams between them
  if (min >= 182 && max <= 214) checkerGrey[k] = 1;
}

// Seeds: the image border, plus the centre of any flat 15x15 patch of checker grey
// (finds the checkerboard inside enclosed holes such as lanyard loops).
const stack = [];
for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
for (const [sx, sy] of seeds) stack.push(sy * w + sx);
const R = 7;
for (let y = R; y < h - R; y += 4) {
  for (let x = R; x < w - R; x += 4) {
    let ok = true;
    for (let dy = -R; dy <= R && ok; dy += 2)
      for (let dx = -R; dx <= R && ok; dx += 2) if (!checkerGrey[(y + dy) * w + x + dx]) ok = false;
    if (ok) stack.push(y * w + x);
  }
}

const removed = new Uint8Array(N);
while (stack.length) {
  const k = stack.pop();
  if (removed[k] || !bgLike[k]) continue;
  removed[k] = 1;
  const x = k % w;
  if (x > 0) stack.push(k - 1);
  if (x < w - 1) stack.push(k + 1);
  if (k >= w) stack.push(k - w);
  if (k < N - w) stack.push(k + w);
}

// Drop small islands of kept pixels (JPEG specks left inside the removed area).
{
  const seen = new Uint8Array(N);
  const comp = [];
  for (let s0 = 0; s0 < N; s0++) {
    if (removed[s0] || seen[s0]) continue;
    comp.length = 0;
    const st = [s0];
    seen[s0] = 1;
    while (st.length) {
      const k = st.pop();
      comp.push(k);
      const x = k % w;
      for (const n of [x > 0 ? k - 1 : -1, x < w - 1 ? k + 1 : -1, k - w, k + w]) {
        if (n < 0 || n >= N || seen[n] || removed[n]) continue;
        seen[n] = 1;
        st.push(n);
      }
    }
    if (comp.length < 400) for (const k of comp) removed[k] = 1;
  }
}

// Distance (chamfer 3-4) from every removed pixel to the nearest kept (artwork) pixel.
const INF = 1e9;
const dist = new Float64Array(N);
for (let k = 0; k < N; k++) dist[k] = removed[k] ? INF : 0;
for (let y = 0; y < h; y++)
  for (let x = 0; x < w; x++) {
    const k = y * w + x;
    if (!dist[k]) continue;
    let d = dist[k];
    if (x > 0) d = Math.min(d, dist[k - 1] + 3);
    if (y > 0) {
      d = Math.min(d, dist[k - w] + 3);
      if (x > 0) d = Math.min(d, dist[k - w - 1] + 4);
      if (x < w - 1) d = Math.min(d, dist[k - w + 1] + 4);
    }
    dist[k] = d;
  }
for (let y = h - 1; y >= 0; y--)
  for (let x = w - 1; x >= 0; x--) {
    const k = y * w + x;
    if (!dist[k]) continue;
    let d = dist[k];
    if (x < w - 1) d = Math.min(d, dist[k + 1] + 3);
    if (y < h - 1) {
      d = Math.min(d, dist[k + w] + 3);
      if (x < w - 1) d = Math.min(d, dist[k + w + 1] + 4);
      if (x > 0) d = Math.min(d, dist[k + w - 1] + 4);
    }
    dist[k] = d;
  }

for (let k = 0; k < N; k++) {
  if (!removed[k]) continue;
  const i = k * 4;
  const d = dist[k] / 3; // ≈ px
  if (d <= BORDER + 1) {
    data[i] = data[i + 1] = data[i + 2] = 255;
    data[i + 3] = d <= BORDER ? 255 : Math.round(255 * (BORDER + 1 - d));
  } else {
    data[i + 3] = 0;
  }
}

await sharp(data, { raw: { width: w, height: h, channels: 4 } })
  .png()
  .toBuffer()
  .then((buf) =>
    sharp(buf)
      .trim({ threshold: 0 })
      .extend({ top: 4, bottom: 4, left: 4, right: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(output),
  );
if (preview) await sharp(output).flatten({ background: "#0F1517" }).resize(512).png().toFile(preview);
console.log("wrote", output);
