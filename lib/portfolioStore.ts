import { readFile, writeFile } from "fs/promises";
import path from "path";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  type PortfolioContent,
} from "@/data/portfolioData";

const PORTFOLIO_JSON_PATH = path.join(process.cwd(), "data", "portfolio.json");

/**
 * Pengeditan hanya diizinkan saat berjalan secara lokal di mode development
 * dan bukan di lingkungan read-only seperti Vercel.
 */
export function isLocalEditable(): boolean {
  return process.env.NODE_ENV === "development" && !process.env.VERCEL;
}

export async function readPortfolioContent(): Promise<PortfolioContent> {
  try {
    const raw = await readFile(PORTFOLIO_JSON_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<PortfolioContent>;
    return {
      hero: parsed.hero
        ? { ...DEFAULT_PORTFOLIO_CONTENT.hero, ...parsed.hero }
        : DEFAULT_PORTFOLIO_CONTENT.hero,
      about: Array.isArray(parsed.about)
        ? parsed.about
        : DEFAULT_PORTFOLIO_CONTENT.about,
      education: Array.isArray(parsed.education)
        ? parsed.education
        : DEFAULT_PORTFOLIO_CONTENT.education,
      experience: Array.isArray(parsed.experience)
        ? parsed.experience
        : DEFAULT_PORTFOLIO_CONTENT.experience,
      skills: Array.isArray(parsed.skills)
        ? parsed.skills
        : DEFAULT_PORTFOLIO_CONTENT.skills,
      work: Array.isArray(parsed.work)
        ? parsed.work
        : DEFAULT_PORTFOLIO_CONTENT.work,
      contact: parsed.contact
        ? { ...DEFAULT_PORTFOLIO_CONTENT.contact, ...parsed.contact }
        : DEFAULT_PORTFOLIO_CONTENT.contact,
    };
  } catch {
    return DEFAULT_PORTFOLIO_CONTENT;
  }
}

export async function writePortfolioContent(
  content: PortfolioContent
): Promise<void> {
  if (!isLocalEditable()) {
    throw new Error(
      "Mode read-only: perubahan data hanya diizinkan di lingkungan lokal (development)."
    );
  }
  const formatted = JSON.stringify(content, null, 2) + "\n";
  await writeFile(PORTFOLIO_JSON_PATH, formatted, "utf-8");
}
