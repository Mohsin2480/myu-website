import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { UPLOAD_FOLDERS, UPLOAD_MAX_BYTES, UPLOAD_TYPES } from "@/lib/blob";

/**
 * Issues short-lived client-upload tokens for Vercel Blob. Images go straight from the
 * browser to Blob, so large files never hit the 4.5 MB serverless body limit.
 */
export async function POST(request: Request) {
  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Token requests come from the admin's browser and need a valid session.
  // Upload-completed callbacks come from Vercel and are verified by handleUpload itself.
  if (body.type === "blob.generate-client-token") {
    if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== request.headers.get("host")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        const folder = pathname.split("/")[0];
        if (!UPLOAD_FOLDERS.includes(folder as (typeof UPLOAD_FOLDERS)[number]) || pathname.includes("..")) {
          throw new Error("Invalid upload path");
        }
        return {
          allowedContentTypes: UPLOAD_TYPES,
          maximumSizeInBytes: UPLOAD_MAX_BYTES,
          addRandomSuffix: true,
          cacheControlMaxAge: 60 * 60 * 24 * 365,
        };
      },
      onUploadCompleted: async () => {
        /* metadata is saved by the admin form, nothing to do here */
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
