import { NextResponse } from "next/server";
import type { PortfolioContent } from "@/data/portfolioData";
import {
  isLocalEditable,
  readPortfolioContent,
  writePortfolioContent,
} from "@/lib/portfolioStore";

export async function GET() {
  const data = await readPortfolioContent();
  return NextResponse.json({
    editable: isLocalEditable(),
    environment: process.env.VERCEL
      ? "vercel"
      : (process.env.NODE_ENV ?? "unknown"),
    data,
  });
}

export async function PUT(request: Request) {
  if (!isLocalEditable()) {
    return NextResponse.json(
      {
        error:
          "Mode read-only: perubahan data portofolio hanya diizinkan saat berjalan di komputer lokal (next dev).",
      },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as Partial<PortfolioContent>;
    if (
      !body ||
      !body.hero ||
      !Array.isArray(body.about) ||
      !Array.isArray(body.education) ||
      !Array.isArray(body.experience) ||
      !Array.isArray(body.skills) ||
      !Array.isArray(body.work) ||
      !body.contact
    ) {
      return NextResponse.json(
        {
          error:
            "Format JSON tidak valid. Harus menyertakan hero, about, education, experience, skills, work, dan contact.",
        },
        { status: 400 }
      );
    }

    const nextContent: PortfolioContent = {
      hero: body.hero,
      about: body.about,
      education: body.education,
      experience: body.experience,
      skills: body.skills,
      work: body.work,
      contact: body.contact,
    };

    await writePortfolioContent(nextContent);

    return NextResponse.json({
      ok: true,
      editable: true,
      message:
        "Berhasil menyimpan ke data/portfolio.json. Silakan git commit & push untuk memperbarui Vercel.",
      data: nextContent,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan data portofolio.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
