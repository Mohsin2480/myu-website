import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getUploadMode, UPLOAD_FOLDERS, UPLOAD_MAX_BYTES, UPLOAD_TYPES } from "@/lib/blob";

/** Local-development stand-in for Vercel Blob: saves into public/uploads. Disabled in production. */
export async function POST(request: Request) {
  if (getUploadMode() !== "local") return NextResponse.json({ error: "Not available" }, { status: 404 });
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await request.formData();
  const file = form.get("file");
  const folder = String(form.get("folder") ?? "");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
  if (!UPLOAD_FOLDERS.includes(folder as (typeof UPLOAD_FOLDERS)[number]))
    return NextResponse.json({ error: "Invalid folder" }, { status: 400 });
  if (!UPLOAD_TYPES.includes(file.type))
    return NextResponse.json({ error: "Unsupported type" }, { status: 400 });
  if (file.size > UPLOAD_MAX_BYTES) return NextResponse.json({ error: "File too large" }, { status: 400 });

  const ext = file.type === "image/png" ? "png" : file.type === "image/jpeg" ? "jpg" : "webp";
  const name = `${crypto.randomUUID()}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads", folder);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${folder}/${name}` });
}
