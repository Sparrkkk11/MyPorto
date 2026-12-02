"use client";

import React from "react";
import {
  ASSETS,
  EXPERIENCE_ITEMS,
  type ThemeMode,
} from "@/data/portfolioData";
import { PixelHeart } from "./PixelIcons";

interface ExperienceSectionProps {
  theme: ThemeMode;
}

export function ExperienceSection({ theme }: ExperienceSectionProps) {
  const isSparxie = theme === "sparxie";

  return (
    <section
      id="experience"
      className="relative mx-auto max-w-[1240px] scroll-mt-6 px-5 pt-[104px] pb-[44px] sm:px-8 lg:pr-[74px]"
    >
      {/* Sparkle Crimson Sakura Watermarks — mix-blend-color */}
      {!isSparxie && (
        <>
          <img
            src={ASSETS.sakuraCrimson}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-[-20px] size-[420px] object-contain opacity-40 mix-blend-color"
          />
          <img
            src={ASSETS.sakuraCrimson}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[260px] left-[40px] size-[420px] object-contain opacity-40 mix-blend-color"
          />
          <img
            src={ASSETS.sakuraCrimson}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-20px] right-[140px] size-[420px] object-contain opacity-40 mix-blend-color"
          />
        </>
      )}

      {/* Section Heading */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-[680px] flex-col gap-2">
          <p
            className={
              isSparxie
                ? "font-sparx-mono text-[14px] tracking-[0.14em] text-[#e8b8a8] uppercase"
                : "font-fauna text-[15px] leading-[24px] tracking-[1.8px] text-[#d5b89b] uppercase"
            }
          >
            // 03 · pengalaman
          </p>
          <h2
            className={
              isSparxie
                ? "font-sparx-display text-[48px] sm:text-[64px] leading-none text-[#f7eee5]"
                : "font-cinzel-regular text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.045em] text-[#fff0e7] uppercase"
            }
          >
            BABAK DEMI BABAK
          </h2>
        </div>
      </div>

      {/* Vertical Timeline List */}
      <ol className="relative z-10 mt-10 flex list-none flex-col gap-6 pl-9 sm:pl-12">
        {/* Vertical Rail */}
        <div
          aria-hidden="true"
          className={`absolute top-5 bottom-6 left-[12px] sm:left-[15px] ${
            isSparxie ? "w-[3px]" : "w-[2px]"
          }`}
          style={{
            backgroundImage: isSparxie
              ? "linear-gradient(180deg, #4de8ff 0%, #ff4fd8 42%, #a73346 100%)"
              : "linear-gradient(180deg, #d5b89b 0%, #8a6a74 65%, rgba(138,106,116,0) 100%)",
          }}
        />

        {EXPERIENCE_ITEMS.map((item) => {
          const isLiveSparx = isSparxie && item.isLive;

          return (
            <li key={item.id} className="relative">
              {/* Left Timeline Node */}
              {isSparxie ? (
                <span
                  aria-hidden="true"
                  className={`absolute top-4 -left-9 sm:-left-12 flex size-[34px] items-center justify-center rounded-full border-2 ${
                    item.isLive
                      ? "border-[#4de8ff] bg-[#281311] shadow-[0_0_14px_#4de8ff]"
                      : "border-[#c89a8f] bg-[#f7eee5] text-[#a73346]"
                  }`}
                >
                  {item.isLive ? (
                    <PixelHeart color="#ff4fd8" width={16} height={14} />
                  ) : (
                    <span className="text-[15px] font-bold">{item.suitGlyph}</span>
                  )}
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute top-[18px] -left-9 sm:-left-11 flex size-[28px] items-center justify-center rounded-full border-2 border-[#d5b89b] bg-[#2d1826] shadow-[0_0_0_4px_rgba(18,7,11,0.7)]"
                >
                  <img
                    src={ASSETS.iconSakuraNode}
                    alt=""
                    width={14}
                    height={14}
                    className="size-[14px]"
                  />
                </span>
              )}

              {/* Timeline Card */}
              <article
                className={`flex flex-col gap-3.5 rounded-[10px] px-5 py-5 sm:px-[26px] sm:py-[22px] transition-transform duration-200 hover:-translate-y-0.5 ${
                  isSparxie
                    ? isLiveSparx
                      ? "border-2 border-[#4de8ff] bg-[#291f24] shadow-[0_0_20px_rgba(77,232,255,0.22),6px_6px_0_#120808]"
                      : "border-2 border-[#c89a8f] bg-[#291f24] shadow-[6px_6px_0_#120808]"
                    : "border-2 border-[rgba(138,106,116,0.5)] bg-[rgba(45,24,38,0.54)] backdrop-blur-[2px]"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3
                      className={
                        isSparxie
                          ? "font-sparx-body text-[20px] sm:text-[21px] font-bold leading-[1.28] text-[#f7eee5]"
                          : "font-rethink-bold text-[20px] sm:text-[21px] leading-[26.25px] text-[#fff0e7]"
                      }
                    >
                      {item.role}
                    </h3>
                    <p
                      className={
                        isSparxie
                          ? "font-sparx-mono mt-1 text-[13.5px] text-[#e8b8a8]"
                          : "font-consolas-regular mt-0.5 text-[14px] leading-[22.4px] text-[#d5b89b]"
                      }
                    >
                      {item.org}
                    </p>
                  </div>

                  {/* Period Badge */}
                  {isSparxie ? (
                    <span
                      className={
                        item.isLive
                          ? "font-sparx-pixel inline-flex items-center rounded-[5px] border border-[#4de8ff]/60 bg-[#180d11] px-3 py-1 text-[13.5px] text-[#4de8ff]"
                          : "font-sparx-mono inline-flex items-center rounded-[5px] border border-[#c89a8f]/60 bg-[#1d1317] px-3 py-1 text-[13px] text-[#e8b8a8]"
                      }
                    >
                      {item.sparxPeriod}
                    </span>
                  ) : (
                    <span
                      className={`font-consolas-bold inline-flex items-center rounded-[6px] px-3 py-[5px] text-[13px] leading-[20.8px] tracking-[0.52px] ${
                        item.badgeVariant === "gold"
                          ? "bg-[#ead2bd] text-[#321522]"
                          : item.badgeVariant === "rose"
                          ? "bg-[#e6b3ab] text-[#321522]"
                          : "border border-[#8a6a74] bg-[#3b2e39] text-[#fff0e7]"
                      }`}
                    >
                      {item.period}
                    </span>
                  )}
                </div>

                {/* Bullet Points */}
                <ul className="flex flex-col gap-1.5 pl-5">
                  {item.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className={`relative list-none ${
                        isSparxie
                          ? "font-sparx-body text-[15.5px] leading-[1.6] text-[#d9c3ba]"
                          : "font-rethink-regular text-[15.5px] leading-[24.8px] text-[#e0c8cc]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-5 top-0 select-none opacity-80"
                      >
                        ◦
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={
                        isSparxie
                          ? "font-sparx-mono inline-flex items-center rounded-full border border-[#c89a8f]/70 bg-[#180d10] px-3 py-1 text-[12.5px] font-bold text-[#e8b8a8]"
                          : "font-consolas-bold inline-flex items-center rounded-full border border-[#8a6a74] bg-[rgba(16,6,11,0.48)] px-3 py-[5px] text-[13px] leading-[20.8px] tracking-[0.39px] text-[#d5b89b]"
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
