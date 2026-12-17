import { NextResponse } from "next/server";
import { del, put } from "@vercel/blob";
import { isVercelBlobUrl, requireAdminApiSession } from "@/lib/api-utils";

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "application/pdf",
]);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        message:
          "BLOB_READ_WRITE_TOKEN is not configured. Add it to .env or paste an image URL instead.",
      },
      { status: 500 },
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "No file provided" },
        { status: 400 },
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { message: "Unsupported file type. Use PNG, JPEG, WebP, GIF, or PDF." },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { message: "File exceeds the 5 MB limit." },
        { status: 400 },
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const pathname = `portfolio/${Date.now()}-${safeName}`;
    const blob = await put(pathname, file, { access: "public" });

    return NextResponse.json({ url: blob.url, pathname: blob.pathname }, { status: 201 });
  } catch (error) {
    console.error("Blob upload failed:", error);
    return NextResponse.json(
      { message: "Failed to upload file." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ deleted: false });
  }

  try {
    const body = (await request.json()) as { url?: unknown };
    if (typeof body?.url !== "string" || !isVercelBlobUrl(body.url)) {
      return NextResponse.json(
        { message: "Valid Vercel Blob URL is required" },
        { status: 400 },
      );
    }

    await del(body.url);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Blob deletion failed:", error);
    return NextResponse.json(
      { message: "Failed to delete file." },
      { status: 500 },
    );
  }
}
