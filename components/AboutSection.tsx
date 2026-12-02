"use client";

import React from "react";
import { ABOUT_CARDS, ASSETS, type ThemeMode } from "@/data/portfolioData";
import { SparxWindowPips } from "./PixelIcons";

interface AboutSectionProps {
  theme: ThemeMode;
}

export function AboutSection({ theme }: AboutSectionProps) {
  const isSparxie = theme === "sparxie";

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1240px] scroll-mt-6 px-5 pt-[110px] pb-[44px] sm:px-8 lg:pr-[74px]"
    >
      {/* Sparkle Watermark Ornaments — mix-blend-color-dodge */}
      {!isSparxie && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[500px] -left-[200px] h-[413px] w-[442px] mix-blend-color-dodge"
          >
            <img
              src={ASSETS.sakuraCreamPink}
              alt=""
              className="size-full object-cover opacity-20"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[40px] right-[-140px] flex size-[860px] items-center justify-center overflow-hidden mix-blend-color-dodge lg:right-[-80px]"
          >
            <img
              src={ASSETS.seigaihaFoxWatermark}
              alt=""
              className="size-[760px] rotate-[24.55deg] object-contain opacity-40"
            />
          </div>
        </>
      )}

      {/* Sparxie Rabbit Mushrooms Mascot Cameo in Bottom-Left Open Stage Space */}
      {isSparxie && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[48px] left-[36px] z-10 hidden flex-col items-center lg:flex"
        >
          <img
            src={ASSETS.rabbitMushrooms}
            alt=""
            className="animate-chibi-bob w-[270px] xl:w-[310px] object-contain drop-shadow-[0_18px_32px_rgba(10,3,6,0.72)]"
          />
          <span className="font-sparx-pixel -mt-2 rounded-full border border-[#4de8ff]/60 bg-[#180d11]/90 px-3 py-0.5 text-[11.5px] text-[#4de8ff] shadow-[0_0_12px_rgba(77,232,255,0.22)]">
            ● DUAL MASCOT · ACTIVE
          </span>
        </div>
      )}

      {/* Section Heading */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-[700px] flex-col gap-2">
          <p
            className={
              isSparxie
                ? "font-sparx-mono text-[14px] tracking-[0.14em] text-[#e8b8a8] uppercase"
                : "font-fauna text-[15px] leading-[24px] tracking-[1.8px] text-[#d5b89b] uppercase"
            }
          >
            // 01 · Tentang saya
          </p>
          <h2
            className={
              isSparxie
                ? "font-sparx-display text-[48px] sm:text-[64px] leading-none text-[#f7eee5]"
                : "font-cinzel-regular text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.045em] text-[#fff0e7] uppercase"
            }
          >
            Siapa di balik topeng?
          </h2>
        </div>

        {isSparxie && (
          <span className="font-sparx-pixel inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#4de8ff] bg-[#1a0e12] px-4 py-1.5 text-[13.5px] text-[#4de8ff]">
            <span className="animate-live-pulse size-2 bg-[#4de8ff] shadow-[0_0_8px_#4de8ff]" />
            LEVEL 01 · MANIFESTO
          </span>
        )}
      </div>

      {/* 3 Staggered Cascading Window Cards (Figma 1:1127 layout) */}
      <div className="relative z-10 mt-10 flex flex-col gap-6">
        {ABOUT_CARDS.map((card) => (
          <article
            key={card.id}
            className={`w-full lg:w-[633px] ${card.offsetClass} overflow-hidden rounded-[10px] transition-transform duration-300 hover:-translate-y-1 ${
              isSparxie
                ? "border-2 border-[#c89a8f] bg-[#291f24] shadow-[8px_8px_0_#120808]"
                : "border-2 border-[rgba(138,106,116,0.5)] bg-[rgba(45,24,38,0.56)] backdrop-blur-[2px]"
            }`}
          >
            {isSparxie ? (
              <>
                <div
                  className="h-[3px] w-full"
                  style={{
                    backgroundImage: "linear-gradient(90deg, #ff4fd8 0%, #4de8ff 100%)",
                  }}
                />
                <div
                  className="flex h-[44px] items-center justify-between px-4"
                  style={{
                    backgroundImage:
                      "linear-gradient(100deg, #f7eee5 55%, #e2c4bb 100%)",
                  }}
                >
                  <span className="font-sparx-mono text-[14px] font-bold text-[#5a1a28]">
                    {card.sparxFile} — {card.title}
                  </span>
                  <SparxWindowPips />
                </div>
              </>
            ) : (
              <div
                className="relative flex h-[44px] items-center justify-center px-4 py-2.5"
                style={{
                  backgroundImage:
                    "linear-gradient(158.36deg, rgba(57, 43, 56, 0.42) 6.17%, rgba(106, 45, 73, 0.42) 67.53%, rgba(138, 53, 83, 0.42) 93.83%)",
                }}
              >
                <img
                  src={ASSETS.plumBlossom}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[7px] left-[9px] size-[30px] -scale-y-100 object-contain opacity-55 mix-blend-hard-light"
                />
                <span className="font-fauna text-[15px] leading-[24px] tracking-[1.2px] text-[#fff0da]">
                  {card.title}
                </span>
                <img
                  src={ASSETS.plumBlossom}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[7px] right-[9px] size-[30px] -scale-y-100 object-contain opacity-55 mix-blend-hard-light"
                />
              </div>
            )}

            <div className="px-6 py-7 sm:px-10 sm:py-8">
              <p
                className={
                  isSparxie
                    ? "font-sparx-body text-[17px] leading-[1.7] text-[#f7eee5]"
                    : "font-rethink-regular text-[16.5px] leading-[28.38px] text-[#e0c8cc]"
                }
              >
                {card.body}
              </p>
            </div>

            {isSparxie && (
              <div className="font-sparx-pixel flex items-center justify-between border-t border-dashed border-[#6a4040] px-6 py-2.5 text-[13px]">
                <span className="text-[#4de8ff]">{card.syncLabel}</span>
                <span className="text-[#c9ada4]">{card.levelLabel}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
