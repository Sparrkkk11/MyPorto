import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isLocalEditable } from "@/lib/portfolioStore";

const ALLOWED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
]);

export async function POST(request: Request) {
  if (!isLocalEditable()) {
    return NextResponse.json(
      {
        error:
          "Mode read-only: unggah gambar hanya diizinkan saat berjalan di komputer lokal (next dev).",
      },
      { status: 403 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    const originalExt = path.extname(file.name).toLowerCase();
    const ext = ALLOWED_EXTENSIONS.has(originalExt) ? originalExt : ".png";
    const baseName = path
      .basename(file.name, originalExt)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "project";

    const fileName = `${baseName}-${Date.now()}${ext}`;
    const targetDir = path.join(process.cwd(), "public", "projects");
    await mkdir(targetDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(targetDir, fileName), buffer);

    return NextResponse.json({
      ok: true,
      url: `/projects/${fileName}`,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal mengunggah gambar.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
