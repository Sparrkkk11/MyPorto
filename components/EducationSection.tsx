"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ASSETS,
  EDUCATION_MILESTONES,
  type ThemeMode,
} from "@/data/portfolioData";
import { PixelHeart, SparxWindowPips } from "./PixelIcons";

interface EducationSectionProps {
  theme: ThemeMode;
}

export function EducationSection({ theme }: EducationSectionProps) {
  const isSparxie = theme === "sparxie";

  const initialIdx = Math.min(1, Math.max(0, EDUCATION_MILESTONES.length - 1));
  const initialPercent = EDUCATION_MILESTONES[initialIdx]?.trackPercent ?? 50;

  // Default focused index = 1 ("2024 – Sekarang", UPI) when available
  const [activeIndex, setActiveIndex] = useState<number>(initialIdx);
  const [koiPos, setKoiPos] = useState<number>(initialPercent);
  const [swimDir, setSwimDir] = useState<1 | -1>(1);
  const [isSwimming, setIsSwimming] = useState<boolean>(false);
  const [swimWaveY, setSwimWaveY] = useState<number>(0);
  const [swimTiltDeg, setSwimTiltDeg] = useState<number>(0);
  const [poseIdx, setPoseIdx] = useState<number>(1);

  const animRef = useRef<number | null>(null);
  const currentPosRef = useRef<number>(initialPercent);

  const handleSelectMilestone = (nextIndex: number) => {
    if (nextIndex === activeIndex && !isSwimming) return;
    const targetPercent = EDUCATION_MILESTONES[nextIndex].trackPercent;
    const startPercent = currentPosRef.current;
    const delta = targetPercent - startPercent;

    setActiveIndex(nextIndex);
    if (Math.abs(delta) < 0.5) return;

    const direction: 1 | -1 = delta >= 0 ? 1 : -1;
    setSwimDir(direction);
    setIsSwimming(true);

    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      currentPosRef.current = targetPercent;
      setKoiPos(targetPercent);
      setSwimWaveY(0);
      setSwimTiltDeg(0);
      setIsSwimming(false);
      return;
    }

    const duration = 920;
    const startTime = performance.now();
    // Cycle through dynamic koi poses from user's attached sprite sheet while swimming
    const swimCycle = [1, 3, 1, 0, 1, 4];

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-in-out
      const eased =
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const nextPos = startPercent + delta * eased;
      currentPosRef.current = nextPos;
      setKoiPos(nextPos);

      // S-curve swimming undulation along the line
      const wave = Math.sin(t * Math.PI * 3) * 9 * (1 - t * 0.25);
      const slope = Math.cos(t * Math.PI * 3) * 11 * (1 - t * 0.35);
      setSwimWaveY(wave);
      setSwimTiltDeg(slope * direction);

      const frameSlot = Math.min(
        swimCycle.length - 1,
        Math.floor(t * swimCycle.length)
      );
      setPoseIdx(swimCycle[frameSlot]);

      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        currentPosRef.current = targetPercent;
        setKoiPos(targetPercent);
        setSwimWaveY(0);
        setSwimTiltDeg(0);
        setPoseIdx(1);
        setIsSwimming(false);
        animRef.current = null;
      }
    };

    animRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (animRef.current !== null) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, []);

  return (
    <section
      id="education"
      className="relative mx-auto max-w-[1240px] scroll-mt-6 px-5 pt-[112px] pb-[48px] sm:px-8 lg:pr-[74px]"
    >
      {/* Sparkle Atmospheric Koi Watermarks — mix-blend-color-burn */}
      {!isSparxie && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[110px] -left-[120px] h-[580px] w-[520px] overflow-hidden opacity-20 mix-blend-color-burn"
          >
            <img
              src={ASSETS.koiSheetWatermark}
              alt=""
              className="h-[220%] w-[240%] max-w-none -translate-x-[32%] -translate-y-[45%] object-contain"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[40px] right-[-80px] size-[560px] opacity-20 mix-blend-color-burn"
          >
            <img
              src={ASSETS.koiSingleWatermark}
              alt=""
              className="size-full object-contain"
            />
          </div>
        </>
      )}

      {/* Section Header */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-[680px] flex-col gap-2">
          <p
            className={
              isSparxie
                ? "font-sparx-mono text-[14px] tracking-[0.14em] text-[#e8b8a8] uppercase"
                : "font-fauna text-[15px] leading-[24px] tracking-[1.8px] text-[#d5b89b] uppercase"
            }
          >
            // 02 · PENDIDIKAN
          </p>
          <h2
            className={
              isSparxie
                ? "font-sparx-display text-[48px] sm:text-[64px] leading-none text-[#f7eee5]"
                : "font-cinzel-regular text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.045em] text-[#fff0e7] uppercase"
            }
          >
            ASAL-USUL SANG LAKON
          </h2>
        </div>
      </div>

      {/* ================= CARDS + KOI TIMELINE STAGE ================= */}
      <div className="relative z-10 mt-10">
        {/* Milestone Cards Row: Focused card expands & shows richer detail */}
        <div className="grid grid-cols-1 items-end gap-6 lg:flex lg:min-h-[395px] lg:items-end lg:gap-8">
          {EDUCATION_MILESTONES.map((item, idx) => {
            const isFocused = idx === activeIndex;
            return (
              <article
                key={item.id}
                onClick={() => handleSelectMilestone(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectMilestone(idx);
                  }
                }}
                aria-expanded={isFocused}
                className={`group relative cursor-pointer overflow-hidden rounded-[10px] transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.26,1)] focus-visible:outline-2 focus-visible:outline-[#ffdbb4] ${
                  isFocused
                    ? "lg:flex-[1.24] lg:-translate-y-2"
                    : "opacity-80 hover:opacity-95 lg:flex-[0.94]"
                } ${
                  isSparxie
                    ? isFocused
                      ? "border-2 border-[#4de8ff] bg-[#291f24] shadow-[0_0_24px_rgba(77,232,255,0.22),8px_8px_0_#120808]"
                      : "border-2 border-[#c89a8f]/75 bg-[#291f24]/90 shadow-[6px_6px_0_#120808]"
                    : isFocused
                    ? "border-2 border-[#d5b89b]/85 bg-[rgba(45,24,38,0.72)] shadow-[0_18px_44px_rgba(10,3,7,0.65)] backdrop-blur-[3px]"
                    : "border-2 border-[rgba(138,106,116,0.45)] bg-[rgba(45,24,38,0.45)] backdrop-blur-[2px]"
                }`}
              >
                {/* Card Window Bar */}
                {isSparxie ? (
                  <>
                    {isFocused && (
                      <div
                        className="h-[3px] w-full"
                        style={{
                          backgroundImage:
                            "linear-gradient(90deg, #ff4fd8 0%, #4de8ff 100%)",
                        }}
                      />
                    )}
                    <div
                      className="flex items-center justify-between gap-2 px-4 py-2.5"
                      style={{
                        backgroundImage:
                          "linear-gradient(100deg, #f7eee5 55%, #e2c4bb 100%)",
                      }}
                    >
                      <span className="font-sparx-mono truncate text-[13.5px] font-bold text-[#5a1a28]">
                        {item.institution}
                      </span>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-sparx-mono hidden text-[12px] font-bold text-[#a73346] sm:inline">
                          {item.status}
                        </span>
                        <SparxWindowPips />
                      </div>
                    </div>
                  </>
                ) : (
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
                    style={{
                      backgroundImage:
                        "linear-gradient(155.7deg, rgba(57, 43, 56, 0.42) 6.17%, rgba(106, 45, 73, 0.42) 67.53%, rgba(138, 53, 83, 0.42) 93.83%)",
                    }}
                  >
                    <span className="font-fauna text-[14px] sm:text-[15px] leading-[24px] tracking-[1.2px] text-[#fff0da]">
                      {item.institution}
                    </span>
                    <span className="font-fauna text-[12.5px] sm:text-[13px] leading-[20.8px] tracking-[1.2px] text-[#fff0da]">
                      {item.status}
                    </span>
                  </div>
                )}

                {/* Card Body */}
                <div
                  className={`flex flex-col transition-all duration-500 ${
                    isFocused ? "gap-4 px-6 py-6 sm:px-7" : "gap-3.5 px-6 py-5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={
                        isSparxie
                          ? `font-sparx-body font-bold text-[#f7eee5] ${
                              isFocused
                                ? "text-[23px] sm:text-[25px] leading-[1.22]"
                                : "text-[20px] leading-[1.26]"
                            }`
                          : `font-rethink-bold text-[#fff0e7] ${
                              isFocused
                                ? "text-[22px] sm:text-[24px] leading-[30px]"
                                : "text-[20px] sm:text-[22px] leading-[28px]"
                            }`
                      }
                    >
                      {item.degree}
                    </h3>
                    {!isFocused && (
                      <span
                        className={
                          isSparxie
                            ? "font-sparx-pixel shrink-0 rounded border border-[#ff4fd8]/60 px-2 py-0.5 text-[11px] text-[#ff4fd8]"
                            : "font-consolas-regular shrink-0 rounded border border-[#d5b89b]/40 px-2 py-0.5 text-[11px] text-[#d5b89b]"
                        }
                      >
                        Klik fokus
                      </span>
                    )}
                  </div>

                  {/* Expanded Detail Content shown ONLY when Focused! */}
                  <div
                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.26,1)] ${
                      isFocused
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={
                          isSparxie
                            ? "font-sparx-body text-[15.5px] leading-[1.64] text-[#d9c3ba]"
                            : "font-rethink-regular text-[15.5px] leading-[24.8px] text-[#e0c8cc]"
                        }
                      >
                        {item.summary}
                      </p>
                      <div
                        className={`mt-3 rounded-[8px] border-l-[3px] px-3.5 py-2.5 text-[13.5px] ${
                          isSparxie
                            ? "font-sparx-body border-[#ff4fd8] bg-[#1a0e12]/85 text-[#f1dfd6]"
                            : "font-rethink-regular border-[#ebc78d] bg-[rgba(18,6,12,0.52)] text-[#ead8c3]"
                        }`}
                      >
                        {item.detailNote}
                      </div>
                    </div>
                  </div>

                  {/* Competency / Course Tags */}
                  <div
                    className={`border-t pt-3 ${
                      isSparxie ? "border-[#6a4040]" : "border-[#594552]"
                    }`}
                  >
                    <p
                      className={
                        isSparxie
                          ? "font-sparx-mono text-[11.5px] font-bold tracking-[0.12em] text-[#e8b8a8] uppercase"
                          : "font-consolas-bold text-[12px] leading-[19.2px] tracking-[1.44px] text-[#d5b89b] uppercase"
                      }
                    >
                      {item.tagsHeading}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={
                            isSparxie
                              ? "font-sparx-mono inline-flex items-center rounded-full border border-[#c89a8f]/70 bg-[#180d10] px-3 py-1 text-[12.5px] font-bold text-[#f7eee5]"
                              : "font-consolas-bold inline-flex items-center rounded-full border border-[#8a6a74] bg-[rgba(16,6,11,0.48)] px-3 py-[5px] text-[13px] leading-[20.8px] tracking-[0.39px] text-[#d5b89b]"
                          }
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ================= HORIZONTAL KOI TIMELINE RAIL ("plot" in 1:1127) ================= */}
        <div className="relative mt-6 h-[118px] w-full select-none">
          {/* Base Track Line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[68px] flex items-center"
          >
            {isSparxie ? (
              <>
                <span className="size-2.5 rounded-full bg-[#ff4fd8] shadow-[0_0_8px_#ff4fd8]" />
                <div
                  className="h-[3px] flex-1"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #a73346 0%, #ff4fd8 45%, #4de8ff 100%)",
                  }}
                />
                <span className="size-2.5 rounded-full bg-[#4de8ff] shadow-[0_0_8px_#4de8ff]" />
              </>
            ) : (
              <>
                <img src={ASSETS.dotEnd} alt="" className="size-[10px] shrink-0" />
                <img
                  src={ASSETS.lineEduLeft}
                  alt=""
                  className="h-[3px] w-[18%] shrink-0 object-fill"
                />
                <img
                  src={ASSETS.lineEduMid}
                  alt=""
                  className="h-[3px] flex-1 object-fill"
                />
                <img
                  src={ASSETS.lineEduRight}
                  alt=""
                  className="h-[3px] w-[24%] shrink-0 object-fill"
                />
                <img src={ASSETS.dotEnd} alt="" className="size-[10px] shrink-0" />
              </>
            )}
          </div>

          {/* Milestone Nodes & Period Badges on the Track */}
          {EDUCATION_MILESTONES.map((m, idx) => {
            const isFocused = idx === activeIndex;
            return (
              <div
                key={`node-${m.id}`}
                style={{ left: `${m.trackPercent}%` }}
                className="absolute top-0 -translate-x-1/2"
              >
                {/* Node Circle + Stem above the Track */}
                <button
                  type="button"
                  onClick={() => handleSelectMilestone(idx)}
                  aria-label={`Fokus ke pendidikan ${m.institution} (${m.period})`}
                  className="group mx-auto flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 focus-visible:outline-none"
                >
                  <div className="relative flex size-[32px] items-center justify-center">
                    {isSparxie ? (
                      <span
                        className={`flex size-[32px] items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          isFocused
                            ? "border-[#4de8ff] bg-[#281311] shadow-[0_0_14px_#4de8ff]"
                            : "border-[#c89a8f] bg-[#f7eee5]"
                        }`}
                      >
                        {isFocused ? (
                          <PixelHeart color="#ff4fd8" width={15} height={13} />
                        ) : (
                          <span className="text-[14px] font-bold text-[#a73346]">
                            ♦︎
                          </span>
                        )}
                      </span>
                    ) : (
                      <>
                        <img
                          src={ASSETS.ringOuter}
                          alt=""
                          className="absolute inset-0 size-[30px] m-auto"
                        />
                        <img
                          src={isFocused ? ASSETS.dotActive : ASSETS.dotInactive}
                          alt=""
                          className="relative size-[20px] transition-transform duration-300 group-hover:scale-110"
                        />
                      </>
                    )}
                  </div>

                  {/* Vertical Stem connecting Active Node to Track */}
                  <div
                    className={`w-[3px] transition-all duration-300 ${
                      isFocused
                        ? isSparxie
                          ? "h-[24px] bg-[#4de8ff] shadow-[0_0_8px_#4de8ff]"
                          : "h-[24px] bg-[#ffdbb4]"
                        : "h-[20px] bg-[#8a6a74]/40"
                    }`}
                  />
                </button>

                {/* Period Pill sitting on the Horizontal Line */}
                <button
                  type="button"
                  onClick={() => handleSelectMilestone(idx)}
                  className={`relative z-20 -mt-1 cursor-pointer rounded-[6px] px-3.5 py-[5px] whitespace-nowrap transition-all duration-300 ${
                    isSparxie
                      ? isFocused
                        ? "font-sparx-pixel border-[1.5px] border-[#4de8ff] bg-[#180d11] text-[13px] text-[#4de8ff] shadow-[0_0_16px_rgba(77,232,255,0.38)]"
                        : "font-sparx-mono border border-[#c89a8f] bg-[#f7eee5] text-[12.5px] font-bold text-[#5a1a28]"
                      : isFocused
                      ? "font-consolas-bold bg-[#ffdbb4] text-[13px] leading-[20.8px] tracking-[0.52px] text-[#321522] shadow-[0_0_20px_rgba(255,219,180,0.35)]"
                      : "font-consolas-bold bg-[#e6b3ab] text-[13px] leading-[20.8px] tracking-[0.52px] text-[#321522] opacity-85 hover:opacity-100"
                  }`}
                >
                  {isSparxie ? m.sparxPeriod : m.period}
                </button>
              </div>
            );
          })}

          {/* ================= ANIMATED SWIMMING KOI ALONG THE PATH (Sparkle Only) ================= */}
          {!isSparxie && (
            <div
              aria-hidden="true"
              style={{
                left: `${koiPos}%`,
                transform: `translate(-50%, calc(-50% + ${swimWaveY}px))`,
              }}
              className="pointer-events-none absolute top-[68px] z-30"
            >
              {/* Water Ripple Ring when Swimming */}
              {isSwimming && (
                <span className="animate-koi-ripple absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ffdbb4]/65" />
              )}

              {/* Primary Swimming Koi */}
              <div
                className={isSwimming ? "" : "animate-koi-bob"}
                style={{
                  transform: `rotate(${swimTiltDeg}deg) scaleX(${swimDir})`,
                  transition: isSwimming ? "none" : "transform 0.35s ease",
                }}
              >
                <img
                  src={ASSETS.koiFrames[poseIdx]}
                  alt=""
                  className={`transition-all duration-200 ${
                    isSwimming
                      ? "h-[46px] w-[72px] opacity-100"
                      : "h-[34px] w-[54px] -translate-y-[32px] opacity-95"
                  } object-contain drop-shadow-[0_4px_12px_rgba(255,140,120,0.45)]`}
                />
              </div>

              {/* Companion Schooling Koi around the Active Milestone Badge */}
              {!isSwimming && (
                <>
                  <img
                    src={ASSETS.koiCurveA}
                    alt=""
                    className="animate-koi-orbit-a absolute -top-[18px] -left-[78px] h-[24px] w-[20px] object-contain opacity-90"
                  />
                  <img
                    src={ASSETS.koiCurveB}
                    alt=""
                    className="animate-koi-orbit-b absolute -top-[22px] left-[58px] h-[25px] w-[21px] object-contain opacity-90"
                  />
                  <img
                    src={ASSETS.koiCurveB}
                    alt=""
                    className="animate-koi-orbit-a absolute top-[6px] -left-[74px] h-[22px] w-[18px] rotate-[-127deg] object-contain opacity-85"
                  />
                  <img
                    src={ASSETS.koiCurveA}
                    alt=""
                    className="animate-koi-orbit-b absolute top-[6px] left-[60px] h-[22px] w-[18px] rotate-[44deg] object-contain opacity-85"
                  />
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
