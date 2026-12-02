"use client";

import React, { useState } from "react";
import {
  ASSETS,
  SKILL_ARCHIVE_LAYERS,
  type SkillArchiveLayer,
  type ThemeMode,
} from "@/data/portfolioData";
import { SparxWindowPips } from "./PixelIcons";

interface SkillsArchiveSectionProps {
  theme: ThemeMode;
}

function buildPixelHpSegments(percent: number) {
  const total = 20;
  const activeCount = Math.max(1, Math.round((percent / 100) * total));
  const c1 = [167, 51, 70];
  const c2 = [232, 184, 168];
  const lerp = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

  return Array.from({ length: total }, (_, i) => {
    if (i < activeCount) {
      const t = activeCount > 1 ? i / (activeCount - 1) : 0;
      const isTip = i === activeCount - 1;
      return {
        bg: isTip
          ? "#ff4fd8"
          : `rgb(${lerp(c1[0], c2[0], t)}, ${lerp(c1[1], c2[1], t)}, ${lerp(
              c1[2],
              c2[2],
              t
            )})`,
        border: isTip ? "#ff4fd8" : "#120808",
        glow: isTip ? "0 0 10px #ff4fd8" : "none",
      };
    }
    return {
      bg: "#140a0d",
      border: "#4a2a32",
      glow: "none",
    };
  });
}

function LayerEmblem({
  layer,
  isSparxie,
}: {
  layer: SkillArchiveLayer;
  isSparxie: boolean;
}) {
  if (layer.id === "software") {
    return (
      <div className="relative flex h-[280px] sm:h-[420px] lg:h-[452px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-[#dfb78d] bg-[#140605]">
        <img
          src={ASSETS.codeEmblem}
          alt="Simbol Software Engineer"
          className="h-full w-full object-contain p-4"
        />
        {isSparxie && (
          <>
            <span className="pointer-events-none absolute top-3.5 left-3.5 size-5 border-t-2 border-l-2 border-[#4de8ff]" />
            <span className="pointer-events-none absolute right-3.5 bottom-3.5 size-5 border-r-2 border-b-2 border-[#ff4fd8]" />
          </>
        )}
      </div>
    );
  }

  if (layer.id === "mechatronics") {
    return (
      <div className="relative flex h-[280px] sm:h-[420px] lg:h-[452px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-[#dfb78d] bg-[#140605] p-6">
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full max-w-[300px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mechCrimson" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c93048" />
              <stop offset="100%" stopColor="#7a1828" />
            </linearGradient>
          </defs>
          {/* Circuit traces */}
          <g
            stroke="#d5b89b"
            strokeOpacity="0.32"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M40 90h52l22 22M280 90h-52l-22 22M40 230h52l22-22M280 230h-52l-22-22" />
            <path d="M160 32v48M160 240v48M32 160h48M240 160h48" />
          </g>
          {/* IC / Microcontroller Core */}
          <rect
            x="92"
            y="92"
            width="136"
            height="136"
            rx="18"
            fill="#1f0b0e"
            stroke="#d5b89b"
            strokeWidth="3"
          />
          {/* Pins */}
          {[118, 146, 174, 202].map((pos) => (
            <g key={pos} stroke="#d5b89b" strokeWidth="4" strokeLinecap="round">
              <line x1={pos} y1="74" x2={pos} y2="92" />
              <line x1={pos} y1="228" x2={pos} y2="246" />
              <line x1="74" y1={pos} x2="92" y2={pos} />
              <line x1="228" y1={pos} x2="246" y2={pos} />
            </g>
          ))}
          {/* Sensor Signal Waveform */}
          <path
            d="M108 164h22l12-34 18 66 16-48 11 16h25"
            fill="none"
            stroke="url(#mechCrimson)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="90" r="5" fill="#c93048" />
          <circle cx="280" cy="90" r="5" fill="#d5b89b" />
          <circle cx="40" cy="230" r="5" fill="#d5b89b" />
          <circle cx="280" cy="230" r="5" fill="#c93048" />
        </svg>
        {isSparxie && (
          <>
            <span className="pointer-events-none absolute top-3.5 left-3.5 size-5 border-t-2 border-l-2 border-[#4de8ff]" />
            <span className="pointer-events-none absolute right-3.5 bottom-3.5 size-5 border-r-2 border-b-2 border-[#ff4fd8]" />
          </>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-[280px] sm:h-[420px] lg:h-[452px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-[#dfb78d] bg-[#140605] p-6">
      <svg
        viewBox="0 0 320 320"
        className="h-full w-full max-w-[300px]"
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="104"
          fill="none"
          stroke="#d5b89b"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeDasharray="8 8"
        />
        <circle
          cx="160"
          cy="160"
          r="72"
          fill="none"
          stroke="#fff0e7"
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        <path
          d="M160 72A88 88 0 0 1 248 160"
          fill="none"
          stroke="#c93048"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M160 104l15 41 41 15-41 15-15 41-15-41-41-15 41-15z"
          fill="#f4ebe4"
          stroke="#c93048"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="160" cy="160" r="8" fill="#c93048" />
      </svg>
      <span className="font-consolas-bold absolute bottom-4 rounded-full border border-[#d5b89b]/50 bg-[#241016]/90 px-3.5 py-1 text-[11.5px] tracking-[0.14em] text-[#fff0e7] uppercase">
        SEDANG DITEMPA · WIP
      </span>
    </div>
  );
}

export function SkillsArchiveSection({ theme }: SkillsArchiveSectionProps) {
  const isSparxie = theme === "sparxie";
  const [activeLayerIdx, setActiveLayerIdx] = useState<number>(0);

  const activeLayer = SKILL_ARCHIVE_LAYERS[activeLayerIdx];

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-[1240px] scroll-mt-6 px-5 pt-[112px] pb-[52px] sm:px-8 lg:pr-[74px]"
    >
      {/* Large subtle watermark of Active Mask behind Archive Deck — mix-blend-saturation */}
      {!isSparxie && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[210px] left-[320px] size-[560px] opacity-20 mix-blend-saturation"
        >
          <img
            src={activeLayer.maskSrc}
            alt=""
            className="size-full object-contain transition-all duration-500"
          />
        </div>
      )}

      {/* Section Header + 3-Mask Selector */}
      <div className="relative z-20 flex flex-wrap items-end justify-between gap-6">
        <div className="flex max-w-[680px] flex-col gap-2">
          <p
            className={
              isSparxie
                ? "font-sparx-mono text-[14px] tracking-[0.14em] text-[#e8b8a8] uppercase"
                : "font-fauna text-[15px] leading-[24px] tracking-[1.8px] text-[#d5b89b] uppercase"
            }
          >
            // 04 · keahlian &amp; kapabilitas
          </p>
          <h2
            className={
              isSparxie
                ? "font-sparx-display text-[48px] sm:text-[64px] leading-none text-[#f7eee5]"
                : "font-cinzel-regular text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.045em] text-[#fff0e7] uppercase"
            }
          >
            SENJATA &amp; MUSLIHAT
          </h2>
        </div>

        {/* Top-Right Fixed-Slot Mascot Selector (Sparkle: 3 Masks, Sparxie: White-Black-White Rabbit Mushrooms) */}
        <div
          role="tablist"
          aria-label={
            isSparxie
              ? "Pilih arsip keahlian berdasarkan jamur kelinci"
              : "Pilih arsip keahlian berdasarkan topeng"
          }
          className="relative flex items-center pr-2"
        >
          {SKILL_ARCHIVE_LAYERS.map((layer, idx) => {
            const selected = idx === activeLayerIdx;
            const slotClass =
              idx === 0
                ? "z-10 -mr-8 -translate-y-1 scale-[0.92] -rotate-[14deg]"
                : idx === 1
                ? "z-20 rotate-0"
                : "z-10 -ml-8 -translate-y-1 scale-[0.92] rotate-[14deg]";

            const iconSrc = isSparxie ? layer.sparxMascotSrc : layer.maskSrc;
            const iconAlt = isSparxie ? layer.sparxMascotName : layer.maskName;

            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? -1 : 0}
                onClick={() => setActiveLayerIdx(idx)}
                title={
                  selected ? `${layer.title} (Aktif)` : `Buka arsip ${layer.title}`
                }
                className={`group relative border-0 bg-transparent p-0 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#ebc78d] ${slotClass} ${
                  selected
                    ? "pointer-events-none scale-75 opacity-0"
                    : "cursor-pointer opacity-100 hover:z-30 hover:translate-y-0 hover:scale-110 hover:rotate-0"
                }`}
              >
                <img
                  src={iconSrc}
                  alt={iconAlt}
                  className="size-[64px] sm:size-[72px] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)] transition-transform duration-300"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= 3-LAYER ARCHIVE DECK ================= */}
      <div className="relative z-10 mt-10 flex flex-col gap-3 lg:h-[558px] lg:flex-row lg:items-stretch lg:gap-0">
        {SKILL_ARCHIVE_LAYERS.map((layer, idx) => {
          const isOpen = idx === activeLayerIdx;

          if (!isOpen) {
            /* Collapsed Archive Folder Spine Tab (matches 1:1127 right-side folder tabs!) */
            const distance = Math.abs(idx - activeLayerIdx);
            const opacityClass =
              distance === 1
                ? "opacity-65 hover:opacity-95"
                : "opacity-40 hover:opacity-85";

            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveLayerIdx(idx)}
                aria-expanded={false}
                title={`Buka arsip ${layer.title}`}
                className={`group relative flex cursor-pointer items-center justify-between overflow-hidden px-4 py-3.5 text-left transition-all duration-300 lg:my-[15px] lg:w-[82px] lg: shrink-0 lg:flex-col lg:justify-center lg:py-6 ${opacityClass} ${
                  isSparxie
                    ? "rounded-[10px] border-2 border-[#c89a8f]/75 bg-[#291f24] lg:rounded-l-none lg:border-l-0"
                    : "rounded-[10px] border-2 border-[rgba(138,106,116,0.55)] bg-[rgba(45,24,38,0.55)] lg:rounded-l-none lg:border-l-0"
                }`}
              >
                {/* Spine Gradient Strip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42px] lg:block"
                  style={{
                    backgroundImage: isSparxie
                      ? "linear-gradient(180deg, rgba(255,79,216,0.16), rgba(77,232,255,0.12))"
                      : "linear-gradient(180deg, rgba(57,43,56,0.35) 6%, rgba(106,45,73,0.35) 68%, rgba(138,53,83,0.35) 94%)",
                  }}
                />

                {/* Mobile Horizontal Spine Title */}
                <div className="flex w-full items-center justify-between gap-3 lg:hidden">
                  <div className="flex items-center gap-3">
                    <img
                      src={isSparxie ? layer.sparxMascotSrc : layer.maskSrc}
                      alt=""
                      className="size-9 object-contain"
                    />
                    <span
                      className={
                        isSparxie
                          ? "font-sparx-mono text-[14px] font-bold tracking-[0.1em] text-[#f7eee5]"
                          : "font-fauna text-[15px] tracking-[1.2px] text-[#fff0da]"
                      }
                    >
                      {layer.title}
                    </span>
                  </div>
                  <span className="font-consolas-bold text-[12px] text-[#d5b89b]">
                    BUKA →
                  </span>
                </div>

                {/* Desktop Vertical Archive Tab Spine */}
                <div className="relative z-10 hidden h-full items-center justify-center gap-2 lg:flex">
                  {layer.spineLines.map((line) => (
                    <div
                      key={line}
                      className={`flex flex-col items-center text-[13px] leading-[1.35] tracking-[0.18em] uppercase ${
                        isSparxie
                          ? "font-sparx-mono font-bold text-[#f7eee5]/85"
                          : "font-fauna text-[#fff0da]/85"
                      }`}
                    >
                      {line.split("").map((ch, cIdx) => (
                        <span key={cIdx}>{ch}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </button>
            );
          }

          /* Active Expanded Archive Folder Layer */
          return (
            <article
              key={layer.id}
              className={`relative flex-1 rounded-[10px] transition-all duration-500 ${
                isSparxie
                  ? "border-2 border-[#c89a8f] bg-[#291f24] shadow-[8px_8px_0_#120808]"
                  : "border-2 border-[rgba(138,106,116,0.65)] bg-[rgba(45,24,38,0.68)] shadow-[0_20px_50px_rgba(8,2,6,0.65)] backdrop-blur-[3px]"
              }`}
            >
              {/* Perched Active Mascot on Top-Right Corner of Open Archive Folder */}
              <div
                key={`perched-${layer.id}`}
                aria-hidden="true"
                className="animate-mask-swoop pointer-events-none absolute -top-[34px] right-4 z-30 hidden sm:block"
              >
                <img
                  src={isSparxie ? layer.sparxMascotSrc : layer.maskSrc}
                  alt=""
                  className="size-[92px] rounded-[28px] object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.82)]"
                />
              </div>

              {/* Archive Folder Header Bar */}
              {isSparxie ? (
                <>
                  <div
                    className="h-[3px] w-full rounded-t-[8px]"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #ff4fd8 0%, #4de8ff 100%)",
                    }}
                  />
                  <div
                    className="flex h-[44px] items-center justify-between px-4 sm:pr-28"
                    style={{
                      backgroundImage:
                        "linear-gradient(100deg, #f7eee5 55%, #e2c4bb 100%)",
                    }}
                  >
                    <span className="font-sparx-mono text-[14px] font-bold text-[#5a1a28]">
                      {layer.sparxWindowTitle} · {layer.title}
                    </span>
                    <SparxWindowPips />
                  </div>
                </>
              ) : (
                <div
                  className="flex h-[44px] items-center justify-between rounded-t-[8px] px-5 py-2.5 sm:pr-28"
                  style={{
                    backgroundImage:
                      "linear-gradient(164.47deg, rgba(57, 43, 56, 0.45) 6.17%, rgba(20, 6, 5, 0.45) 67.53%, rgba(0, 0, 0, 0.45) 93.83%)",
                  }}
                >
                  <span className="font-fauna text-[15px] leading-[24px] tracking-[1.2px] text-[#fff0da]">
                    {layer.title}
                  </span>
                </div>
              )}

              {/* Archive Inner 2-Column Content */}
              <div
                key={`content-${layer.id}`}
                className="animate-skill-reveal grid grid-cols-1 gap-6 p-5 sm:p-6 md:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]"
              >
                {/* Left Emblem Frame */}
                <LayerEmblem layer={layer} isSparxie={isSparxie} />

                {/* Right Capabilities & Meters */}
                <div className="flex flex-col justify-between gap-5 py-1">

                  {/* Skill Progress Bars: Smooth Gradient in Sparkle, 20-Segment Pixel HP Bar in Sparxie */}
                  <div className="flex flex-col gap-3.5">
                    {layer.metrics.map((metric) => {
                      if (isSparxie) {
                        const segs = buildPixelHpSegments(metric.percent);
                        return (
                          <div key={metric.label} className="flex flex-col gap-1.5">
                            <div className="font-sparx-mono flex items-center justify-between text-[13px]">
                              <span className="text-[#f1dfd6]">{metric.label}</span>
                              <span className="text-[#e8b8a8]">
                                {metric.percent}%
                              </span>
                            </div>
                            <div
                              className="flex gap-[3px]"
                              role="progressbar"
                              aria-valuenow={metric.percent}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-label={metric.label}
                            >
                              {segs.map((seg, sIdx) => (
                                <span
                                  key={sIdx}
                                  className="h-[13px] flex-1"
                                  style={{
                                    backgroundColor: seg.bg,
                                    border: `1px solid ${seg.border}`,
                                    boxShadow: seg.glow,
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={metric.label} className="flex flex-col gap-[5px]">
                          <div className="font-consolas-regular flex items-center justify-between text-[13px] leading-[20.8px] text-[#e0c8cc]">
                            <span>{metric.label}</span>
                            <span>{metric.percent}%</span>
                          </div>
                          <div
                            role="progressbar"
                            aria-valuenow={metric.percent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={metric.label}
                            className="h-[10px] w-full overflow-hidden rounded-full border border-[#594552] bg-[rgba(12,4,8,0.65)]"
                          >
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${metric.percent}%`,
                                backgroundImage:
                                  "linear-gradient(90deg, #a63a57 0%, #d5b89b 100%)",
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Ecosystem / Toolchain Pills */}
                  <div
                    className={`border-t pt-3.5 ${
                      isSparxie ? "border-[#6a4040]" : "border-[#594552]"
                    }`}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {layer.tools.map((tool) => (
                        <span
                          key={tool}
                          className={
                            isSparxie
                              ? "font-sparx-mono rounded-full border border-[#c89a8f]/65 bg-[#180d10] px-2.5 py-1 text-[11.5px] font-bold text-[#e8b8a8]"
                              : "font-consolas-bold rounded-full border border-[#8a6a74]/80 bg-[rgba(16,6,11,0.5)] px-2.5 py-1 text-[11.5px] text-[#d5b89b]"
                          }
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
