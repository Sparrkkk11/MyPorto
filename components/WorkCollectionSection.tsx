"use client";

import React, { useMemo, useState } from "react";
import {
  ASSETS,
  WORK_PROJECTS,
  type ThemeMode,
  type WorkCategory,
  type WorkProject,
} from "@/data/portfolioData";
import { GridIcon, PixelHeart } from "./PixelIcons";

interface WorkCollectionSectionProps {
  theme: ThemeMode;
}

type ViewMode = "card" | "grid";

const PAGE_SIZE = 6; // 3 x 2 Grid Mode per user specification

const CATEGORY_FILTERS: { id: WorkCategory; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" },
  { id: "mechatronics", label: "Mekatronika" },
];

function ProjectArtwork({
  artKind,
  imageUrl,
  title,
  isSparxie,
  isHighlighted,
}: {
  artKind?: WorkProject["artKind"];
  imageUrl?: string;
  title: string;
  isSparxie: boolean;
  isHighlighted?: boolean;
}) {
  return (
    <div
      className={`group/art relative flex h-[196px] sm:h-[214px] w-full items-center justify-center overflow-hidden rounded-[12px] ${
        imageUrl ? "p-0" : "p-4"
      } ${
        isSparxie
          ? "border-2 border-[#5a1a28] bg-[#241d24]"
          : "border border-[#d5b89b]/65 bg-[#1b1018] shadow-[inset_0_0_32px_rgba(12,4,9,0.85)]"
      }`}
      style={
        !isSparxie && !imageUrl
          ? {
              backgroundImage:
                "radial-gradient(circle at 50% 42%, rgba(179,18,47,0.22) 0%, rgba(43,27,39,0.55) 55%, rgba(20,9,15,0.92) 100%)",
            }
          : undefined
      }
    >
      {/* Subtle theatrical corner ticks in Sparkle mode */}
      {!isSparxie && (
        <>
          <span className="pointer-events-none absolute top-2 left-2 z-10 size-3 border-t border-l border-[#d5b89b]/45 transition-colors group-hover:border-[#ebc78d]" />
          <span className="pointer-events-none absolute top-2 right-2 z-10 size-3 border-t border-r border-[#d5b89b]/45 transition-colors group-hover:border-[#ebc78d]" />
          <span className="pointer-events-none absolute bottom-2 left-2 z-10 size-3 border-b border-l border-[#d5b89b]/45 transition-colors group-hover:border-[#ebc78d]" />
          <span className="pointer-events-none absolute right-2 bottom-2 z-10 size-3 border-b border-r border-[#d5b89b]/45 transition-colors group-hover:border-[#ebc78d]" />
        </>
      )}

      {/* Sparxie Camera Brackets when hovered / foreground */}
      {isSparxie && isHighlighted && (
        <>
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 size-4 border-t-[3px] border-l-[3px] border-[#4de8ff]" />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 size-4 border-r-[3px] border-b-[3px] border-[#4de8ff]" />
        </>
      )}

      <div className="flex size-full items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.04]">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="size-full object-cover"
        />
      ) : (
      <>

      {artKind === "digilib" && (
        <img
          src={ASSETS.iconDigiLibArt}
          alt=""
          width={250}
          height={161}
          className="h-auto max-h-[156px] w-[min(100%,246px)] object-contain"
        />
      )}

      {artKind === "neuroscan" && (
        <svg
          viewBox="0 0 240 155"
          aria-hidden="true"
          className="h-auto max-h-[156px] w-[min(100%,246px)] text-[#d4bfd6]"
        >
          <path
            d="M27 42V23h25m136 0h25v19m0 71v19h-25m-136 0H27v-19M18 77h204m-102-66v133"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".36"
          />
          <ellipse
            cx="120"
            cy="77"
            rx="65"
            ry="57"
            fill="#3d384d"
            stroke="#9f8ba7"
            strokeOpacity=".8"
          />
          <path
            d="M119 35c-9-8-20-4-27 2-10-2-20 5-23 15-9 3-12 12-9 20-5 8-2 19 6 24 1 12 12 21 24 20 8 9 20 10 29 2m2-83c9-8 20-4 27 2 10-2 20 5 23 15 9 3 12 12 9 20 5 8 2 19-6 24-1 12-12 21-24 20-8 9-20 10-29 2"
            fill="#85748e"
            stroke="#dcc6da"
            strokeWidth="1.3"
          />
          <path
            d="M116 53c-6-6-11-7-15-3-4 5-2 10 1 14l-8 8c-6-3-12-2-15 4-5 10 5 18 12 16 6-3 6-9 7-13l8 4c5 4 7 10 3 15m15-45c6-6 11-7 15-3 4 5 2 10-1 14l8 8c6-3 12-2 15 4 5 10-5 18-12 16-6-3-6-9-7-13l-8 4c-5 4-7 10-3 15"
            fill="none"
            stroke="#e7d4e6"
            strokeOpacity=".78"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M119 37v81m3-81v81" stroke="#362f43" strokeWidth="1.7" />
        </svg>
      )}

      {artKind === "isyaraku" && (
        <svg
          viewBox="0 0 240 155"
          aria-hidden="true"
          className="h-auto max-h-[156px] w-[min(100%,246px)] text-[#f0b8af]"
        >
          <path
            d="M29 43V24h22m138 0h22v19m0 69v19h-22m-138 0H29v-19M43 57h154M43 78h154M43 99h154M76 35v88m22-88v88m22-88v88m22-88v88m22-88v88"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".2"
          />
          <path
            d="M103 131c-4-13-9-16-18-28L70 86c-3-5 1-10 6-8l17 9-4-39c-1-7 7-9 9-3l8 25 1-46c0-6 9-6 10 0l3 42 7-36c1-6 10-4 10 2l-3 37 10-22c3-5 10-2 9 4l-7 43c-2 13-8 24-10 37Z"
            fill="#623b48"
            stroke="#c7888c"
            strokeWidth="1.4"
          />
          <g
            fill="none"
            stroke="#ebbaab"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M121 118 93 93 81 85 74 82m47 36-18-42-5-14-4-15m27 71-7-43-1-17-1-17V25m9 93 7-43 2-15 2-13 1-14m-12 85 20-39 3-12 4-15m-45 24 11-1h14l13 4" />
          </g>
          <g fill="#ffdbb4">
            <circle cx="121" cy="118" r="3.6" />
            <circle cx="93" cy="93" r="3" />
            <circle cx="81" cy="85" r="2.7" />
            <circle cx="103" cy="76" r="3" />
            <circle cx="98" cy="62" r="2.6" />
            <circle cx="114" cy="75" r="3" />
            <circle cx="112" cy="41" r="2.5" />
            <circle cx="112" cy="25" r="2.5" />
            <circle cx="128" cy="75" r="3" />
            <circle cx="133" cy="33" r="2.5" />
            <circle cx="141" cy="79" r="3" />
            <circle cx="148" cy="52" r="2.5" />
          </g>
        </svg>
      )}

      {artKind === "pulsenode" && (
        <svg
          viewBox="0 0 240 155"
          aria-hidden="true"
          className="h-auto max-h-[156px] w-[min(100%,246px)] text-[#ebc78d]"
        >
          <rect
            x="24"
            y="22"
            width="192"
            height="111"
            rx="8"
            fill="#35242d"
            stroke="currentColor"
            strokeOpacity=".45"
            strokeWidth="1.3"
          />
          <path
            d="M24 52h192M24 104h192M72 22v111M168 22v111"
            stroke="currentColor"
            strokeOpacity=".16"
          />
          <rect
            x="86"
            y="46"
            width="68"
            height="62"
            rx="6"
            fill="#1e1218"
            stroke="#f0b8af"
            strokeWidth="1.6"
          />
          <path
            d="M68 60h18M68 77h18M68 94h18M154 60h18M154 77h18M154 94h18M104 30v16M120 30v16M136 30v16M104 108v16M120 108v16M136 108v16"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M36 82h14l7-16 10 30 9-22 6 8h16"
            fill="none"
            stroke="#ffdbb4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="120"
            cy="77"
            r="14"
            fill="none"
            stroke="#c9a45c"
            strokeWidth="1.8"
          />
          <circle cx="120" cy="77" r="5" fill="#e2556b" />
        </svg>
      )}

      {artKind === "telebot" && (
        <svg
          viewBox="0 0 240 155"
          aria-hidden="true"
          className="h-auto max-h-[156px] w-[min(100%,246px)] text-[#e4ba96]"
        >
          <rect
            x="26"
            y="24"
            width="188"
            height="107"
            rx="9"
            fill="#2c1d27"
            stroke="currentColor"
            strokeOpacity=".5"
          />
          <circle
            cx="78"
            cy="78"
            r="34"
            fill="none"
            stroke="#c93048"
            strokeWidth="5"
            strokeDasharray="140 60"
          />
          <circle cx="78" cy="78" r="5" fill="#ffdbb4" />
          <path
            d="M78 78L98 60"
            stroke="#ffdbb4"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="130" y="44" width="64" height="12" rx="3" fill="#aa566c" />
          <rect x="130" y="64" width="50" height="12" rx="3" fill="#ad896f" />
          <rect x="130" y="84" width="58" height="12" rx="3" fill="#7d708a" />
          <path
            d="M130 110h64"
            stroke="currentColor"
            strokeOpacity=".45"
            strokeWidth="2"
          />
        </svg>
      )}

      {artKind === "sortirvisi" && (
        <svg
          viewBox="0 0 240 155"
          aria-hidden="true"
          className="h-auto max-h-[156px] w-[min(100%,246px)] text-[#f0b8af]"
        >
          <line
            x1="20"
            y1="118"
            x2="220"
            y2="118"
            stroke="#d5b89b"
            strokeWidth="4"
            strokeDasharray="10 6"
          />
          <rect
            x="44"
            y="68"
            width="36"
            height="36"
            rx="4"
            fill="#a63a57"
            stroke="#ffdbb4"
            strokeWidth="1.8"
          />
          <circle
            cx="124"
            cy="86"
            r="20"
            fill="#7d708a"
            stroke="#4de8ff"
            strokeWidth="1.8"
          />
          <polygon
            points="184,64 206,104 162,104"
            fill="#ad896f"
            stroke="#ffdbb4"
            strokeWidth="1.8"
          />
          <path
            d="M96 58V48h10M152 58V48h-10M96 108v10h10M152 108v10h-10"
            fill="none"
            stroke="#ffdbb4"
            strokeWidth="2"
          />
        </svg>
      )}

      {artKind === "sirkuitsim" && (
        <svg
          viewBox="0 0 240 155"
          aria-hidden="true"
          className="h-auto max-h-[156px] w-[min(100%,246px)] text-[#ebc78d]"
        >
          <rect
            x="22"
            y="22"
            width="196"
            height="111"
            rx="8"
            fill="#1e131a"
            stroke="currentColor"
            strokeOpacity=".4"
          />
          <path
            d="M32 78 Q 54 28, 76 78 T 120 78 T 164 78 T 208 78"
            fill="none"
            stroke="#c93048"
            strokeWidth="3.2"
          />
          <path
            d="M32 78 Q 54 52, 76 78 T 120 78 T 164 78 T 208 78"
            fill="none"
            stroke="#ffdbb4"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        </svg>
      )}

      {artKind === "ruangkelas" && (
        <div className="flex items-center justify-center gap-4">
          {isSparxie ? (
            <PixelHeart color="#ff4fd8" width={64} height={55} />
          ) : (
            <img
              src={ASSETS.sparkleMask}
              alt=""
              className="size-[120px] object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.6)]"
            />
          )}
        </div>
      )}
      </>
      )}
      </div>
    </div>
  );
}

function StageProjectCard({
  project,
  isSparxie,
  variant,
}: {
  project: WorkProject;
  isSparxie: boolean;
  variant: "center" | "side" | "grid";
}) {
  const isCenter = variant === "center";
  const isSide = variant === "side";

  if (isSparxie) {
    /* ---------- SPARXIE PLAYING CARD (Aligned to Sparkle Card Layout + RGB Glitch) ---------- */
    const isRedSuit =
      project.cardSuit === "heart" || project.cardSuit === "diamond";

    return (
      <article
        data-active-card={isCenter ? "true" : undefined}
        className={`sparxie-playing-card group relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] p-[18px] ${
          isSide ? "opacity-75" : ""
        }`}
      >
        {/* Inner Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] rounded-[12px] border border-[#5a1a28]/18"
        />

        <div className="relative z-10 flex flex-col gap-3.5">
          {/* Top Playing-Card Header: Rank+Suit | Centered Rabbit Hat | Year */}
          <div className="flex items-center justify-between px-1 pt-0.5">
            <span
              className={`font-sparx-display text-[22px] leading-none ${
                isRedSuit ? "text-[#a73346]" : "text-[#281311]"
              }`}
            >
              {project.cardRank} {project.suitChar}
            </span>
            <img
              src={ASSETS.rabbitHat}
              alt=""
              width={26}
              height={26}
              className="size-[26px] object-contain transition-transform duration-300 group-hover:-rotate-12"
            />
            <span className="font-sparx-mono text-[12px] font-bold text-[#5a1a28]/80">
              {project.year}
            </span>
          </div>

          {/* Artwork Box */}
          <ProjectArtwork
            artKind={project.artKind}
            imageUrl={project.imageUrl}
            title={project.title}
            isSparxie={true}
            isHighlighted={isCenter}
          />

          {/* Centered Category Pill + Title + Ornamental Divider */}
          <div className="pt-0.5 text-center">
            <span className="font-sparx-mono inline-block rounded-full border border-[#a73346]/35 bg-[#a73346]/12 px-2.5 py-0.5 text-[10.5px] font-bold tracking-[1.2px] text-[#a73346] uppercase">
              {project.categoryLabel}
            </span>
            <h3 className="sparxie-card-title font-sparx-display mt-2 text-[26px] sm:text-[29px] leading-[1.08] tracking-[0.02em] text-[#281311]">
              {project.title}
            </h3>
            <div className="mt-2.5 flex items-center gap-2.5 px-2">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#5a1a28]/45" />
              <span
                className={`text-[11px] ${
                  isRedSuit ? "text-[#a73346]" : "text-[#281311]"
                }`}
                aria-hidden="true"
              >
                {project.suitChar}
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#5a1a28]/45" />
            </div>
          </div>

          {/* Centered Description */}
          <div
            className={`flex items-center justify-center px-2 text-center ${
              variant === "grid" ? "min-h-[96px] pb-2" : "min-h-[118px] pb-2"
            }`}
          >
            <p
              className={`font-sparx-body text-[#5a1a28] ${
                variant === "grid"
                  ? "text-[14.5px] leading-[22px]"
                  : "max-w-[330px] text-[15.5px] sm:text-[16.5px] leading-[23.5px]"
              }`}
            >
              {project.description}
            </p>
          </div>
        </div>

        {/* Bottom Tags + Repo Icon Button */}
        <div className="relative z-10 mt-2 flex items-center justify-between gap-2 border-t border-[#5a1a28]/20 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="font-sparx-mono rounded-full border border-[#5a1a28]/30 bg-[#5a1a28]/8 px-2.5 py-0.5 text-[11.5px] font-bold text-[#5a1a28]"
              >
                {t}
              </span>
            ))}
          </div>
          {project.repoUrl && !isSide && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title={project.repoLabel ?? "Buka Proyek"}
              aria-label={project.repoLabel ?? "Buka repositori proyek"}
              className="font-sparx-mono inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-[#5a1a28]/50 bg-[#281311] text-[13px] font-bold text-[#4de8ff] transition-all hover:scale-110 hover:border-[#ff4fd8] hover:text-[#ff4fd8]"
            >
              ↗
            </a>
          )}
        </div>
      </article>
    );
  }

  /* ---------- SPARKLE STAGE CARD (Enhanced Theatrical Velvet & Gilt Frame) ---------- */
  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] border-2 p-[18px] transition-all duration-300 ${
        isCenter
          ? "border-[#ebc78d] bg-gradient-to-b from-[#341c29] via-[#27151f] to-[#1a0c13] shadow-[0_26px_64px_rgba(8,2,6,0.88),0_0_36px_rgba(179,18,47,0.22)]"
          : isSide
          ? "border-[#d5b89b]/55 bg-gradient-to-b from-[#2c1924]/75 to-[#1b0d14]/75 backdrop-blur-[2px] hover:border-[#d5b89b]/90"
          : "border-[#d5b89b]/75 bg-gradient-to-b from-[#311b27] via-[#26141e] to-[#190b12] hover:-translate-y-1.5 hover:border-[#ebc78d] hover:shadow-[0_18px_42px_rgba(8,2,6,0.8),0_0_24px_rgba(179,18,47,0.18)]"
      }`}
    >
      {/* Inner Hairline Gilt Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[13px] border border-[#d5b89b]/18"
      />

      <div className="relative z-10 flex flex-col gap-3.5">
        {/* Top Theatrical Card Header: Corner Pips + Centered Sakura Emblem */}
        <div className="flex items-center justify-between px-1 pt-0.5">
          <span className="font-cinzel-regular text-[11px] tracking-[0.16em] text-[#d5b89b]/60">
            {project.cardRank} {project.suitChar}
          </span>
          <img
            src={ASSETS.iconSakuraCard}
            alt=""
            width={24}
            height={24}
            className="size-[24px] transition-transform duration-300 group-hover:rotate-12"
          />
          <span className="font-consolas-regular text-[11px] text-[#d5b89b]/70">
            {project.year}
          </span>
        </div>

        {/* Artwork Box */}
        <ProjectArtwork
          artKind={project.artKind}
          imageUrl={project.imageUrl}
          title={project.title}
          isSparxie={false}
        />

        {/* Centered Title with Ornamental Divider */}
        <div className="pt-0.5 text-center">
          <span className="font-consolas-bold inline-block rounded-full border border-[#d5b89b]/25 bg-[#8c2c47]/20 px-2.5 py-0.5 text-[10.5px] tracking-[1.2px] text-[#e6b3ab] uppercase">
            {project.categoryLabel}
          </span>
          <h3 className="font-cinzel-bold mt-2 text-[24px] sm:text-[27px] leading-[1.12] tracking-[-0.02em] text-[#fff0e7]">
            {project.title}
          </h3>
          <div className="mt-2.5 flex items-center gap-2.5 px-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d5b89b]/55" />
            <span className="text-[10px] text-[#ebc78d]" aria-hidden="true">
              ✦
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d5b89b]/55" />
          </div>
        </div>

        {/* Centered Description */}
        <div
          className={`flex items-center justify-center px-2 text-center ${
            variant === "grid" ? "min-h-[96px] pb-2" : "min-h-[118px] pb-2"
          }`}
        >
          <p
            className={`font-rethink-regular text-[#e0c8cc] ${
              variant === "grid"
                ? "text-[14.5px] leading-[22px]"
                : "max-w-[330px] text-[16px] sm:text-[17px] leading-[24px]"
            }`}
          >
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Tags + Repo Link */}
      <div className="relative z-10 mt-2 flex items-center justify-between gap-2 border-t border-[#d5b89b]/25 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-consolas-bold rounded-full border border-[rgba(213,184,155,0.28)] bg-[rgba(16,6,11,0.52)] px-2.5 py-0.5 text-[11.5px] leading-[18px] text-[#d5b89b]"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.repoUrl && !isSide && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            title={project.repoLabel ?? "Repositori"}
            aria-label={project.repoLabel ?? "Buka repositori proyek"}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#d5b89b]/40 bg-[rgba(16,6,11,0.6)] text-[#d5b89b] transition-all hover:scale-110 hover:border-[#ebc78d] hover:bg-[#8c2c47]/40"
          >
            <img
              src={ASSETS.iconExternalRepo}
              alt=""
              width={15}
              height={15}
              className="size-[15px]"
            />
          </a>
        )}
      </div>
    </article>
  );
}

export function WorkCollectionSection({ theme }: WorkCollectionSectionProps) {
  const isSparxie = theme === "sparxie";

  // Two modes per user spec: "card" (fanned canvas stage) & "grid" (3x2 with pagination)
  const [viewMode, setViewMode] = useState<ViewMode>("card");
  const [category, setCategory] = useState<WorkCategory>("all");
  const [activeCardIdx, setActiveCardIdx] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredProjects = useMemo(() => {
    if (category === "all") return WORK_PROJECTS;
    return WORK_PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const safeCardIdx =
    filteredProjects.length > 0 ? activeCardIdx % filteredProjects.length : 0;

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProjects.slice(start, start + PAGE_SIZE);
  }, [filteredProjects, safePage]);

  const handleCategoryChange = (nextCat: WorkCategory) => {
    setCategory(nextCat);
    setActiveCardIdx(0);
    setCurrentPage(1);
  };

  const stepCard = (delta: number) => {
    if (filteredProjects.length === 0) return;
    setActiveCardIdx(
      (prev) => (prev + delta + filteredProjects.length) % filteredProjects.length
    );
  };

  const leftIdx =
    filteredProjects.length > 1
      ? (safeCardIdx - 1 + filteredProjects.length) % filteredProjects.length
      : null;
  const rightIdx =
    filteredProjects.length > 2
      ? (safeCardIdx + 1) % filteredProjects.length
      : filteredProjects.length === 2
      ? (safeCardIdx + 1) % 2
      : null;

  return (
    <section
      id="work"
      className="relative mx-auto max-w-[1240px] scroll-mt-6 px-5 pt-[112px] pb-[64px] sm:px-8 lg:pr-[74px]"
    >
      {/* Sparkle Background Cream Sakura Watermarks — mix-blend-lighten */}
      {!isSparxie && (
        <>
          <img
            src={ASSETS.sakuraOutlineCream}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[180px] -left-[180px] size-[420px] object-contain opacity-20 mix-blend-lighten"
          />
          <img
            src={ASSETS.sakuraOutlineCream}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[240px] -right-[140px] size-[420px] object-contain opacity-20 mix-blend-lighten"
          />
          <img
            src={ASSETS.sakuraOutlineCream}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[20px] left-1/2 size-[430px] -translate-x-1/2 object-contain opacity-20 mix-blend-lighten"
          />
        </>
      )}

      {/* Section Header + Mode Switcher (Card Mode vs 3x2 Grid Mode) */}
      <div className="relative z-20 flex flex-wrap items-end justify-between gap-6">
        <div className="flex max-w-[680px] flex-col gap-2">
          <p
            className={
              isSparxie
                ? "font-sparx-mono text-[14px] tracking-[0.14em] text-[#e8b8a8] uppercase"
                : "font-fauna text-[15px] leading-[24px] tracking-[1.8px] text-[#d5b89b] uppercase"
            }
          >
            // 05 · Work Collection
          </p>
          <h2
            className={
              isSparxie
                ? "font-sparx-display text-[48px] sm:text-[64px] leading-none text-[#f7eee5]"
                : "font-cinzel-regular text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.045em] text-[#fff0e7] uppercase"
            }
          >
            PANGGUNG PERTUNJUKAN
          </h2>
        </div>

        {/* Mode Switcher Controls (Unified circular toggle matching Sparkle layout) */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === "card" ? "grid" : "card"))
            }
            aria-pressed={viewMode === "grid"}
            title={
              viewMode === "card"
                ? "Ganti ke Grid Mode (3 × 2)"
                : "Ganti ke Card Mode (Tumpukan Kartu)"
            }
            aria-label={
              viewMode === "card"
                ? "Ganti ke tampilan Grid 3 kali 2"
                : "Ganti ke tampilan Card Mode"
            }
            className={`flex size-[52px] cursor-pointer items-center justify-center rounded-full border-2 transition-all hover:scale-105 ${
              isSparxie
                ? "border-[#c89a8f] bg-[#291f24] text-[#f7eee5] shadow-[3px_3px_0_#120808] hover:border-[#4de8ff] hover:text-[#4de8ff]"
                : "border-[#d5b89b]/70 bg-[#1e0914]/75 text-[#d5b89b] hover:border-[#d5b89b] hover:text-[#fff0e7]"
            }`}
          >
            {viewMode === "card" ? (
              <img
                src={ASSETS.iconModeCard}
                alt=""
                width={26}
                height={26}
                className="size-[26px]"
              />
            ) : (
              <GridIcon size={24} />
            )}
          </button>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div
        role="group"
        aria-label="Filter kategori proyek"
        className="relative z-20 mt-6 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex flex-wrap gap-2.5">
          {CATEGORY_FILTERS.map((f) => {
            const active = category === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => handleCategoryChange(f.id)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13.5px] transition-all ${
                  isSparxie
                    ? active
                      ? "font-sparx-mono border-2 border-[#e8b8a8] bg-[#f7eee5] font-bold text-[#281311]"
                      : "font-sparx-mono border-2 border-[#e8b8a8]/65 bg-[#281311]/80 font-bold text-[#f7eee5] hover:border-[#ff4fd8]"
                    : active
                    ? "font-consolas-bold border-2 border-[#d5b89b] bg-[#ead2bd] text-[#321522]"
                    : "font-consolas-bold border border-[#8a6a74] bg-[rgba(24,10,16,0.75)] text-[#e0c8cc] hover:border-[#d5b89b]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <span
          className={
            isSparxie
              ? "font-sparx-pixel text-[13px] text-[#4de8ff]"
              : "font-consolas-regular text-[13px] text-[#d5b89b]/85"
          }
        >
          {viewMode === "card"
            ? `Kartu ${safeCardIdx + 1} dari ${filteredProjects.length}`
            : `Halaman ${safePage} dari ${totalPages} · ${filteredProjects.length} Karya`}
        </span>
      </div>

      {/* ================= MODE 1: CARD FAN MODE (Figma 1:1127 Canvas) ================= */}
      {viewMode === "card" && filteredProjects.length > 0 && (
        <div className="relative z-10 mt-10">
          <div className="relative mx-auto flex min-h-[650px] sm:min-h-[690px] max-w-[1120px] items-center justify-center py-6">
            {/* Left Fanned Background Card */}
            {leftIdx !== null && filteredProjects.length >= 2 && (
              <div
                onClick={() => setActiveCardIdx(leftIdx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveCardIdx(leftIdx);
                  }
                }}
                aria-label={`Pilih kartu sebelumnya: ${filteredProjects[leftIdx].title}`}
                className="hidden w-[400px] xl:w-[432px] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.26,1)] lg:absolute lg:top-[76px] lg:left-[26px] lg:z-10 lg:block lg:scale-[0.93] lg:-rotate-[8deg] lg:opacity-75 lg:hover:-translate-y-2 lg:hover:scale-[0.96] lg:hover:-rotate-[5deg] lg:hover:opacity-95"
              >
                <StageProjectCard
                  project={filteredProjects[leftIdx]}
                  isSparxie={isSparxie}
                  variant="side"
                />
              </div>
            )}

            {/* Center Foreground Featured Card */}
            <div
              key={filteredProjects[safeCardIdx].id}
              className="animate-skill-reveal relative z-20 w-full max-w-[468px] transition-all duration-500"
            >
              <StageProjectCard
                project={filteredProjects[safeCardIdx]}
                isSparxie={isSparxie}
                variant="center"
              />
            </div>

            {/* Right Fanned Background Card */}
            {rightIdx !== null &&
              filteredProjects.length >= 3 &&
              rightIdx !== leftIdx && (
                <div
                  onClick={() => setActiveCardIdx(rightIdx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveCardIdx(rightIdx);
                    }
                  }}
                  aria-label={`Pilih kartu berikutnya: ${filteredProjects[rightIdx].title}`}
                  className="hidden w-[400px] xl:w-[432px] cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.26,1)] lg:absolute lg:top-[76px] lg:right-[26px] lg:z-10 lg:block lg:scale-[0.93] lg:rotate-[8deg] lg:opacity-75 lg:hover:-translate-y-2 lg:hover:scale-[0.96] lg:hover:rotate-[5deg] lg:hover:opacity-95"
                >
                  <StageProjectCard
                    project={filteredProjects[rightIdx]}
                    isSparxie={isSparxie}
                    variant="side"
                  />
                </div>
              )}
          </div>

          {/* Deck Carousel Controls */}
          <div className="mt-5 flex justify-center">
            <div
              className={`inline-flex flex-wrap items-center justify-center gap-3 rounded-full border-2 px-3 py-2 ${
                isSparxie
                  ? "border-[#c89a8f] bg-[#291f24] shadow-[4px_4px_0_#120808]"
                  : "border-[#d5b89b]/45 bg-[#1b0d14]/85 shadow-[0_12px_30px_rgba(8,2,6,0.55)] backdrop-blur-[4px]"
              }`}
            >
              <button
                type="button"
                onClick={() => stepCard(-1)}
                aria-label="Kartu sebelumnya"
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-all hover:-translate-x-0.5 ${
                  isSparxie
                    ? "font-sparx-mono bg-[#180d11] font-bold text-[#f7eee5] hover:text-[#4de8ff]"
                    : "font-consolas-bold border border-[#8a6a74]/60 bg-[#2d1826] text-[#fff0e7] hover:border-[#ebc78d] hover:text-[#ebc78d]"
                }`}
              >
                <span>←</span>
                <span className="hidden sm:inline">Sebelumnya</span>
              </button>

              <div className="flex items-center gap-2 px-1">
                {filteredProjects.map((proj, idx) => {
                  const current = idx === safeCardIdx;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveCardIdx(idx)}
                      aria-label={`Ke kartu ${proj.title}`}
                      aria-current={current ? "true" : undefined}
                      className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                        current
                          ? isSparxie
                            ? "w-7 bg-[#ff4fd8] shadow-[0_0_10px_#ff4fd8]"
                            : "w-7 bg-[#ebc78d] shadow-[0_0_10px_rgba(235,199,141,0.5)]"
                          : "w-2.5 bg-[#8a6a74]/55 hover:bg-[#d5b89b]"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepCard(1)}
                aria-label="Kartu berikutnya"
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-all hover:translate-x-0.5 ${
                  isSparxie
                    ? "font-sparx-mono bg-[#180d11] font-bold text-[#f7eee5] hover:text-[#4de8ff]"
                    : "font-consolas-bold border border-[#8a6a74]/60 bg-[#2d1826] text-[#fff0e7] hover:border-[#ebc78d] hover:text-[#ebc78d]"
                }`}
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODE 2: 3 × 2 GRID MODE + PAGINATION ================= */}
      {viewMode === "grid" && (
        <div className="relative z-10 mt-9">
          <div
            key={`${safePage}-${category}`}
            className="animate-skill-reveal grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {paginatedProjects.map((proj) => (
              <StageProjectCard
                key={proj.id}
                project={proj}
                isSparxie={isSparxie}
                variant="grid"
              />
            ))}
          </div>

          {/* Enhanced Pagination Bar */}
          <nav
            aria-label="Navigasi halaman koleksi karya"
            className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row"
          >
            <span
              className={
                isSparxie
                  ? "font-sparx-mono text-[13px] text-[#e8b8a8]"
                  : "font-consolas-regular text-[13px] text-[#d5b89b]/85"
              }
            >
              Menampilkan {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filteredProjects.length)} dari{" "}
              {filteredProjects.length} karya
            </span>

            <div
              className={`inline-flex items-center gap-2 rounded-full border-2 p-1.5 ${
                isSparxie
                  ? "border-[#c89a8f] bg-[#291f24] shadow-[4px_4px_0_#120808]"
                  : "border-[#d5b89b]/45 bg-[#1b0d14]/85 shadow-[0_12px_30px_rgba(8,2,6,0.55)]"
              }`}
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-all disabled:cursor-not-allowed disabled:opacity-35 ${
                  isSparxie
                    ? "font-sparx-mono bg-[#180d11] font-bold text-[#f7eee5] hover:text-[#4de8ff]"
                    : "font-consolas-bold text-[#e0c8cc] hover:bg-[#2d1826] hover:text-[#fff0e7]"
                }`}
              >
                <span>←</span>
                <span className="hidden sm:inline">Sebelumnya</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, idx) => {
                  const pageNum = idx + 1;
                  const isCurrent = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`flex size-9 cursor-pointer items-center justify-center rounded-full text-[13px] transition-all ${
                        isSparxie
                          ? isCurrent
                            ? "font-sparx-pixel border border-[#4de8ff] bg-[#180d11] font-bold text-[#4de8ff] shadow-[0_0_12px_rgba(77,232,255,0.35)]"
                            : "font-sparx-mono text-[#f7eee5]/80 hover:bg-[#180d11] hover:text-[#ff4fd8]"
                          : isCurrent
                          ? "font-consolas-bold bg-gradient-to-br from-[#f5e4c4] to-[#d9b37c] font-bold text-[#2a0e12] shadow-[0_0_14px_rgba(235,199,141,0.4)]"
                          : "font-consolas-bold text-[#d5b89b]/80 hover:bg-[#2d1826] hover:text-[#fff0e7]"
                      }`}
                    >
                      0{pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-all disabled:cursor-not-allowed disabled:opacity-35 ${
                  isSparxie
                    ? "font-sparx-mono bg-[#180d11] font-bold text-[#f7eee5] hover:text-[#4de8ff]"
                    : "font-consolas-bold text-[#e0c8cc] hover:bg-[#2d1826] hover:text-[#fff0e7]"
                }`}
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <span>→</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </section>
  );
}
