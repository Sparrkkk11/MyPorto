"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ASSETS,
  HERO_CONTENT,
  STREAM_COMMENT_POOL,
  type StreamComment,
  type ThemeMode,
} from "@/data/portfolioData";
import { PixelGift, PixelHeart, SparxWindowPips } from "./PixelIcons";

interface FloatingHeart {
  id: number;
  color: string;
  rightPx: number;
  size: number;
}

interface HeaderHeroProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  headerRef: React.RefObject<HTMLElement | null>;
  isMaskDocked: boolean;
  navMaskSlotRef: React.RefObject<HTMLDivElement | null>;
  lastScrollMaskRectRef: React.RefObject<DOMRect | null>;
}

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const SPARKLE_MARQUEE_WORDS = HERO_CONTENT.sparkleTapeItems;
const SPARXIE_MARQUEE_ITEMS = HERO_CONTENT.sparxieTapeItems;

export function HeaderHero({
  theme,
  onToggleTheme,
  activeSection,
  headerRef,
  isMaskDocked,
  navMaskSlotRef,
  lastScrollMaskRectRef,
}: HeaderHeroProps) {
  const isSparxie = theme === "sparxie";
  const navMaskButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasDockedRef = useRef(false);

  // FLIP animation when mask returns from scrollbar back to navbar slot
  useLayoutEffect(() => {
    const wasDocked = wasDockedRef.current;
    wasDockedRef.current = isMaskDocked;
    if (!wasDocked || isMaskDocked) return;

    const btn = navMaskButtonRef.current;
    const fromRect = lastScrollMaskRectRef.current;
    if (!btn || !fromRect) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const toRect = btn.getBoundingClientRect();
    const dx = fromRect.left - toRect.left;
    const dy = fromRect.top - toRect.top;

    btn.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.92) rotate(12deg)` },
        { transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)" },
      ],
      {
        duration: 440,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );
  }, [isMaskDocked, lastScrollMaskRectRef]);

  // Sparkle interactive portrait & pointer tilt
  const [maskOpened, setMaskOpened] = useState(false);
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });

  // Sparxie Live Stream Box dynamic state
  const [streamSeconds, setStreamSeconds] = useState(868); // 00:14:28
  const [viewerCount, setViewerCount] = useState(128);
  const [likeCount, setLikeCount] = useState(412);
  const [comments, setComments] = useState<StreamComment[]>(() =>
    STREAM_COMMENT_POOL.slice(0, 3).map((item, idx) => ({
      ...item,
      id: `init-${idx}`,
    }))
  );
  const [commentInput, setCommentInput] = useState("");
  const [burstHearts, setBurstHearts] = useState<FloatingHeart[]>([]);
  const poolCursorRef = useRef(3);
  const heartIdRef = useRef(1);

  // Sparxie live stream ticker: REC timer + viewer fluctuation + continuous live comments + periodic hearts
  useEffect(() => {
    if (!isSparxie) return;

    const secTimer = window.setInterval(() => {
      setStreamSeconds((s) => s + 1);
      setViewerCount((v) => {
        const delta = Math.random() > 0.52 ? 1 : Math.random() < 0.42 ? -1 : 0;
        return Math.max(96, Math.min(199, v + delta));
      });
    }, 1000);

    const chatTimer = window.setInterval(() => {
      const nextTemplate =
        STREAM_COMMENT_POOL[poolCursorRef.current % STREAM_COMMENT_POOL.length];
      poolCursorRef.current += 1;
      setComments((prev) => [
        ...prev.slice(-3),
        { ...nextTemplate, id: `auto-${Date.now()}-${poolCursorRef.current}` },
      ]);
      if (nextTemplate.isGift) {
        setLikeCount((c) => c + 3);
      }
    }, 2600);

    const autoHeartTimer = window.setInterval(() => {
      const palette = ["#ff4fd8", "#4de8ff", "#ffe14d"];
      const id = heartIdRef.current++;
      const rightPx = 28 + Math.round(Math.random() * 78);
      const size = 20 + Math.round(Math.random() * 18);
      const color = palette[id % palette.length];
      setBurstHearts((prev) => [...prev.slice(-7), { id, color, rightPx, size }]);
      setLikeCount((c) => c + 1);
    }, 1500);

    return () => {
      window.clearInterval(secTimer);
      window.clearInterval(chatTimer);
      window.clearInterval(autoHeartTimer);
    };
  }, [isSparxie]);

  const formatRecDuration = (totalSec: number) => {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const triggerHeartBurst = () => {
    const palette = ["#ff4fd8", "#4de8ff", "#ffe14d"];
    const added: FloatingHeart[] = [0, 1, 2].map((i) => {
      const id = heartIdRef.current++;
      return {
        id,
        color: palette[(id + i) % palette.length],
        rightPx: 24 + i * 26 + Math.round(Math.random() * 14),
        size: 22 + i * 6,
      };
    });
    setBurstHearts((prev) => [...prev.slice(-6), ...added]);
    setLikeCount((c) => c + 3);
  };

  const triggerGiftAlert = () => {
    setComments((prev) => [
      ...prev.slice(-3),
      {
        id: `gift-${Date.now()}`,
        who: "pengunjung",
        text: "mengirim KARTU AS ×5",
        glyph: "★",
        color: "#ffe14d",
        isGift: true,
      },
    ]);
    triggerHeartBurst();
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev.slice(-3),
      {
        id: `user-${Date.now()}`,
        who: "kamu_live",
        text: trimmed,
        glyph: "♠︎",
        color: "#4de8ff",
      },
    ]);
    setCommentInput("");
    triggerHeartBurst();
  };

  const handleFigurePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isSparxie) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerTilt({ x: nx * 6, y: ny * -5 });
  };

  const resetFigurePointer = () => {
    setPointerTilt({ x: 0, y: 0 });
  };

  return (
    <div className="relative pb-6">
      {/* Subtle hero backdrop blur feather */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] backdrop-blur-[2.5px]"
        style={{
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 80%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:pr-[74px]">
        {/* ================= HEADER / NAVBAR ================= */}
        <header
          id="top"
          ref={headerRef}
          className="flex flex-wrap items-center justify-between gap-4 pt-[18px] pb-[12px]"
        >
          {isSparxie ? (
            <a
              href="#top"
              aria-label="Beranda Sparxie"
              className="group inline-flex items-center rounded-[10px] py-1.5 pr-4 pl-1 transition-opacity hover:opacity-100"
            >
              <span className="font-sparx-display text-[42px] sm:text-[50px] leading-[28px] tracking-[0.04em] text-[rgba(247,238,229,0.28)] transition-colors duration-300 group-hover:text-[rgba(247,238,229,0.72)]">
                SPARX
              </span>
            </a>
          ) : (
            <a
              href="#top"
              aria-label="Beranda Sparkle"
              className="group inline-flex items-center rounded-[10px] py-1.5 pr-4 pl-1 transition-opacity hover:opacity-100"
            >
              <span className="font-cinzel-bold text-[40px] sm:text-[48px] leading-[28px] tracking-[-1.12px] text-[rgba(255,240,218,0.26)] transition-colors duration-300 group-hover:text-[rgba(255,240,218,0.68)]">
                SPARK
              </span>
            </a>
          )}

          <nav
            aria-label="Navigasi utama"
            className="order-3 flex w-full flex-wrap items-center justify-center gap-x-[22px] gap-y-1 md:order-2 md:w-auto"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`border-b-2 px-1 py-2 text-[15px] leading-[24px] transition-colors ${
                    isSparxie
                      ? `font-sparx-mono ${
                          isCurrent
                            ? "border-[#4de8ff] text-[#4de8ff]"
                            : "border-transparent text-[#f7eee5]/85 hover:border-[#ff4fd8] hover:text-[#f7eee5]"
                        }`
                      : `font-fauna ${
                          isCurrent
                            ? "border-[#e2b477] text-[#fff5e6]"
                            : "border-transparent text-[#ead8c6] hover:border-[#e6b3ab] hover:text-[#fff0e7]"
                        }`
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="order-2 flex items-center gap-3 md:order-3">
            {/* Theme Switcher Mask Slot */}
            <div ref={navMaskSlotRef} className="size-[56px] shrink-0">
              {!isMaskDocked && (
                <button
                  ref={navMaskButtonRef}
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    isSparxie
                      ? "Aktifkan tema Sparkle. Tema aktif Sparxie."
                      : "Aktifkan tema Sparxie. Tema aktif Sparkle."
                  }
                  title={
                    isSparxie
                      ? "Ganti ke tema Sparkle"
                      : "Ganti ke tema Sparxie (Live Stream)"
                  }
                  className="group relative flex size-[56px] cursor-pointer items-center justify-center rounded-[10px] p-[3px] transition-transform duration-200 hover:-rotate-6 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#d5b89b]"
                >
                  <img
                    src={isSparxie ? ASSETS.rabbitMask : ASSETS.sparkleMask}
                    alt=""
                    className="size-[50px] object-contain drop-shadow-[0_3px_6px_#1a111b]"
                  />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* ================= HERO MAIN STAGE ================= */}
        {!isSparxie ? (
          /* ---------- SPARKLE HERO (Revised Figma 1:1127 + Moving Animated Figure) ---------- */
          <section
            aria-labelledby="profile-title"
            className="mt-8 grid grid-cols-1 items-end gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)] lg:gap-11"
          >
            {/* Left Copy (Matches 1:1127 order: Buttons -> Bio -> Hazel Dide Febrano) */}
            <div className="flex flex-col items-start justify-end gap-[18px] pb-4 lg:pb-[44px]">
              <div className="flex flex-wrap items-center gap-4 pb-0.5">
                <a
                  href="#work"
                  className="font-fauna inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[10px] border-2 border-[#120607] px-6 text-[16px] leading-[25.6px] tracking-[0.48px] text-[#2a0e12] shadow-[5px_5px_0px_rgba(10,4,5,0.88)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_rgba(10,4,5,0.95)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(165.5deg, rgb(245, 228, 196) 0%, rgb(223, 192, 142) 100%)",
                  }}
                >
                  <span>Lihat proyek</span>
                  <img
                    src={ASSETS.iconArrowDark}
                    alt=""
                    width={18}
                    height={18}
                    className="size-[18px] shrink-0"
                  />
                </a>
                <a
                  href="#contact"
                  className="font-fauna inline-flex min-h-[48px] items-center justify-center rounded-[10px] border-2 border-[#c99b63] bg-[rgba(14,7,8,0.58)] px-6 text-[16px] leading-[25.6px] tracking-[0.48px] text-[#f5e4c4] shadow-[5px_5px_0px_rgba(182,126,58,0.38)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[rgba(36,16,14,0.78)]"
                >
                  Kontak
                </a>
              </div>

              <p className="font-fauna max-w-[495px] text-[15.5px] sm:text-[16px] leading-[25.92px] text-[#ead8c3] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                {HERO_CONTENT.sparkleDescription}
              </p>

              <h1
                id="profile-title"
                tabIndex={-1}
                className="flex flex-col pt-1 select-none"
              >
                <span className="font-cinzel-bold whitespace-nowrap text-[56px] sm:text-[76px] xl:text-[92.16px] leading-[0.91] tracking-[-0.045em] text-[#f6e6c8] drop-shadow-[3px_4px_0_rgba(110,20,28,0.72)]">
                  {HERO_CONTENT.firstName}
                </span>
                <span className="font-cinzel-regular text-[56px] sm:text-[76px] xl:text-[92.16px] leading-[0.91] tracking-[-0.045em] text-[#ebc78d] drop-shadow-[3px_4px_0_rgba(110,20,28,0.72)]">
                  {HERO_CONTENT.lastName}
                </span>
              </h1>
            </div>

            {/* Right Animated Figure Stage */}
            <div className="relative flex items-end justify-center lg:justify-end">
              {/* Breathing Crimson-Gold Stage Halo */}
              <div
                aria-hidden="true"
                className="animate-hero-aura pointer-events-none absolute right-[4%] bottom-[6%] h-[360px] w-[380px] rounded-full blur-[22px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(196,42,48,0.34) 0%, rgba(191,73,50,0.22) 32%, rgba(184,122,52,0.16) 52%, transparent 74%)",
                }}
              />

              {/* Drifting Theatrical Sakura Embers around Moving Figure */}
              <img
                src={ASSETS.iconSakuraFooter}
                alt=""
                aria-hidden="true"
                className="animate-petal pointer-events-none absolute top-[14%] left-[12%] z-20 size-5 opacity-80"
                style={{ animationDelay: "0s" }}
              />
              <img
                src={ASSETS.iconSakuraCard}
                alt=""
                aria-hidden="true"
                className="animate-petal pointer-events-none absolute top-[34%] right-[4%] z-20 size-6 opacity-75"
                style={{ animationDelay: "2.1s" }}
              />
              <img
                src={ASSETS.iconSakuraNode}
                alt=""
                aria-hidden="true"
                className="animate-petal pointer-events-none absolute bottom-[28%] left-[18%] z-20 size-4 opacity-80"
                style={{ animationDelay: "3.8s" }}
              />

              {/* Interactive Animated Figure */}
              <button
                type="button"
                onClick={() => setMaskOpened((v) => !v)}
                onPointerMove={handleFigurePointerMove}
                onPointerLeave={resetFigurePointer}
                aria-pressed={maskOpened}
                aria-label="Klik atau arahkan kursor untuk menggeser topeng figur"
                className="group relative z-10 -mb-[38px] block w-[min(100%,396px)] cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-[#ebc78d]"
              >
                <div
                  className="animate-hero-figure relative transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(${pointerTilt.x}px, ${pointerTilt.y}px, 0)`,
                  }}
                >
                  <img
                    src={ASSETS.heroPortrait}
                    alt="Potret figur Hazel Dide Febrano"
                    width={960}
                    height={1222}
                    className="block h-auto w-full select-none object-cover drop-shadow-[0_18px_48px_rgba(5,2,3,0.82)]"
                  />

                  {/* Animated Fox Mask on Figure */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute z-20 aspect-square w-[48.5%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_10px_18px_rgba(8,3,6,0.78)] transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.26,1)] ${
                      maskOpened
                        ? "top-[14.5%] left-[31%] rotate-[18deg] scale-[0.62]"
                        : "top-[19%] left-[53%] rotate-[1.8deg] scale-100 group-hover:top-[14.5%] group-hover:left-[31%] group-hover:rotate-[18deg] group-hover:scale-[0.62]"
                    }`}
                  >
                    <img
                      src={ASSETS.sparkleMask}
                      alt=""
                      className="size-full object-contain"
                    />
                  </span>
                </div>
              </button>
            </div>
          </section>
        ) : (
          /* ---------- SPARXIE HERO (Same layout as Sparkle Hero + sparxie_live.exe) ---------- */
          <section
            aria-labelledby="profile-title"
            className="mt-8 grid grid-cols-1 items-end gap-8 pb-6 lg:mt-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)] lg:gap-11"
          >
            {/* Left Copy (Matches Sparkle order: Buttons -> Bio -> HAZEL DIDE / FEBRANO) */}
            <div className="flex flex-col items-start justify-end gap-[18px] pb-4 lg:pb-[44px]">
              <div className="flex flex-wrap items-center gap-4 pb-0.5">
                <a
                  href="#work"
                  className="font-sparx-mono inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-2 border-[#fff0d2] px-6 text-[16px] font-bold text-[#281311] shadow-[4px_4px_0_#0e0606] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                  style={{
                    backgroundImage: "linear-gradient(180deg, #f3dfb8 0%, #d9b87d 100%)",
                  }}
                >
                  <span>Lihat proyek →</span>
                </a>
                <a
                  href="#contact"
                  className="font-sparx-mono inline-flex min-h-[48px] items-center justify-center rounded-[10px] border-2 border-[#e3c48f] bg-[#140a0a] px-6 text-[16px] font-bold text-[#f7eee5] shadow-[4px_4px_0_#7a5a3a] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Kontak
                </a>
              </div>

              <p className="font-sparx-body max-w-[520px] text-[16.5px] sm:text-[17.5px] leading-[1.6] text-[#f1dfd6]">
                {HERO_CONTENT.sparxieDescription}
              </p>

              <h1
                id="profile-title"
                tabIndex={-1}
                className="font-sparx-display flex flex-col pt-1 text-[54px] sm:text-[76px] xl:text-[94px] leading-[0.9] tracking-[0.005em] select-none"
              >
                <span className="block whitespace-nowrap text-[#f7eee5] uppercase">
                  {HERO_CONTENT.firstName}
                </span>
                <span
                  className="block bg-clip-text text-transparent uppercase"
                  style={{
                    backgroundImage: "linear-gradient(180deg, #f3dfb8 0%, #d9b87d 100%)",
                  }}
                >
                  {HERO_CONTENT.lastName}
                </span>
              </h1>
            </div>

            {/* Right Stream Window: sparxie_live.exe (Figure is STILL, Stream Box is ALIVE!) */}
            <div className="mx-auto w-full max-w-[536px] overflow-hidden rounded-[10px] border-2 border-[#c89a8f] bg-[#291f24] shadow-[10px_10px_0_#120808]">
              {/* Cream Window Bar */}
              <div
                className="flex h-[44px] items-center justify-between px-4"
                style={{
                  backgroundImage: "linear-gradient(100deg, #f7eee5 55%, #e2c4bb 100%)",
                }}
              >
                <span className="font-sparx-mono text-[14px] font-bold text-[#5a1a28]">
                  sparxie_live.exe
                </span>
                <SparxWindowPips />
              </div>

              {/* Camera Viewport */}
              <div
                className="relative h-[495px] sm:h-[516px] overflow-hidden"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, #291f24 0 14px, #2d2229 14px 28px)",
                }}
              >
                {/* Static Figure inside Stream Frame (Figure stays still, Rabbit Mask shifts on hover/click!) */}
                <div className="absolute inset-x-0 bottom-[52px] z-10 flex justify-center overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMaskOpened((v) => !v)}
                    aria-pressed={maskOpened}
                    aria-label="Klik atau arahkan kursor untuk menggeser topeng kelinci"
                    className="group relative block w-[335px] sm:w-[355px] cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-[#4de8ff]"
                  >
                    <img
                      src={ASSETS.heroPortrait}
                      alt="Potret figur Hazel mengenakan topeng kelinci di kotak siaran"
                      className="block h-auto w-full select-none object-cover opacity-95 drop-shadow-[0_12px_28px_rgba(8,3,5,0.85)]"
                    />
                    {/* Interactive Rabbit Mask: shifts on hover/click like Sparkle */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute z-20 aspect-square w-[46.5%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_16px_rgba(10,4,6,0.8)] transition-all duration-500 ease-[cubic-bezier(0.22,0.8,0.26,1)] ${
                        maskOpened
                          ? "top-[13.5%] left-[31%] rotate-[18deg] scale-[0.62]"
                          : "top-[17.5%] left-[51%] -rotate-1 scale-100 group-hover:top-[13.5%] group-hover:left-[31%] group-hover:rotate-[18deg] group-hover:scale-[0.62]"
                      }`}
                    >
                      <img
                        src={ASSETS.rabbitMask}
                        alt=""
                        className="size-full object-contain"
                      />
                    </span>
                  </button>
                </div>

                {/* Subtle dark vignette at bottom of camera feed so live chat stays super legible */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-[52px] h-[200px]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(25,14,18,0) 0%, rgba(20,10,14,0.84) 100%)",
                  }}
                />

                {/* Cyan Camera Corner Brackets */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18px] left-[18px] size-[32px] border-t-[3px] border-l-[3px] border-[#4de8ff]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[18px] right-[18px] size-[32px] border-t-[3px] border-r-[3px] border-[#4de8ff]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[68px] left-[18px] size-[32px] border-b-[3px] border-l-[3px] border-[#4de8ff]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[18px] bottom-[68px] size-[32px] border-r-[3px] border-b-[3px] border-[#4de8ff]"
                />

                {/* Top-Left LIVE + REC + Viewer Status */}
                <div className="absolute top-[28px] left-[30px] z-20 flex flex-wrap items-center gap-2.5">
                  <span className="animate-live-pulse font-sparx-pixel rounded-[4px] bg-[#d62b4b] px-2.5 py-0.5 text-[14px] font-bold text-white shadow-[0_0_12px_rgba(214,43,75,0.65)]">
                    LIVE
                  </span>
                  <span className="font-sparx-pixel flex items-center gap-1.5 rounded bg-[#140a0d]/80 px-2 py-0.5 text-[13px] text-[#4de8ff]">
                    <span className="animate-rec-blink inline-block size-2 rounded-full bg-[#4de8ff]" />
                    REC {formatRecDuration(streamSeconds)}
                  </span>
                  <span className="font-sparx-mono rounded bg-[#140a0d]/80 px-2 py-0.5 text-[11.5px] text-[#f7eee5]/85">
                    {viewerCount} menonton · {likeCount} suka
                  </span>
                </div>

                {/* Ambient + Dynamic Floating Pixel Hearts on Right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 bottom-[60px] z-20 w-[150px] overflow-hidden"
                >
                  <div
                    className="animate-heart-rise absolute bottom-[90px] right-[38px]"
                    style={{ animationDelay: "0s" }}
                  >
                    <PixelHeart color="#ff4fd8" width={36} height={31} />
                  </div>
                  <div
                    className="animate-heart-rise absolute bottom-[70px] right-[86px]"
                    style={{ animationDelay: "1.2s" }}
                  >
                    <PixelHeart color="#4de8ff" width={21} height={18} />
                  </div>
                  <div
                    className="animate-heart-rise absolute bottom-[64px] right-[32px]"
                    style={{ animationDelay: "2.4s" }}
                  >
                    <PixelHeart color="#ffe14d" width={28} height={24} />
                  </div>
                  {burstHearts.map((h) => (
                    <div
                      key={h.id}
                      className="animate-heart-rise absolute bottom-[64px]"
                      style={{ right: `${h.rightPx}px` }}
                    >
                      <PixelHeart
                        color={h.color}
                        width={h.size}
                        height={Math.round((h.size * 6) / 7)}
                      />
                    </div>
                  ))}
                </div>

                {/* Rolling Live Comment Bubbles */}
                <div
                  aria-live="polite"
                  className="absolute right-[26px] bottom-[68px] left-[26px] z-20 flex flex-col items-start gap-2"
                >
                  {comments.map((msg, idx) => {
                    const total = comments.length;
                    const age = total - 1 - idx; // 0 is newest
                    const opacityClass =
                      age >= 3
                        ? "opacity-40"
                        : age === 2
                        ? "opacity-60"
                        : age === 1
                        ? "opacity-85"
                        : "opacity-100";

                    if (msg.isGift) {
                      return (
                        <div
                          key={msg.id}
                          className={`animate-chat-in font-sparx-pixel flex items-center gap-2.5 rounded-[6px] border-[1.5px] border-[#ffe14d] bg-[rgba(26,14,18,0.94)] px-3 py-1.5 text-[13px] text-[#ffe14d] shadow-[0_0_14px_rgba(255,225,77,0.25)] ${opacityClass}`}
                        >
                          <PixelGift size={16} />
                          <span>
                            <b>{msg.who}</b> {msg.text}
                          </span>
                        </div>
                      );
                    }

                    const isNewest = age === 0;
                    return (
                      <div
                        key={msg.id}
                        className={`animate-chat-in flex max-w-full items-center gap-2.5 rounded-full bg-[rgba(26,14,18,0.92)] py-1.5 pr-3.5 pl-1.5 text-[13.5px] text-[#f7eee5] transition-opacity duration-300 ${opacityClass}`}
                        style={{
                          border: `1.5px solid ${msg.color}`,
                          boxShadow: isNewest
                            ? `0 0 16px ${
                                msg.color === "#4de8ff"
                                  ? "rgba(77,232,255,0.34)"
                                  : "rgba(255,79,216,0.34)"
                              }`
                            : "none",
                        }}
                      >
                        <span className="flex size-[25px] shrink-0 items-center justify-center rounded-full bg-[#f7eee5] text-[13px] font-bold text-[#a73346]">
                          {msg.glyph}
                        </span>
                        <span className="truncate">
                          <b
                            className="font-sparx-mono mr-1.5"
                            style={{ color: msg.color }}
                          >
                            {msg.who}
                          </b>
                          <span className="font-sparx-body">{msg.text}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Interactive Bottom Comment & Reaction Bar */}
                <form
                  onSubmit={handleCommentSubmit}
                  className="absolute inset-x-0 bottom-0 z-30 flex h-[52px] items-center justify-between gap-2 border-t-[1.5px] border-[#ff4fd8] bg-[#1f1118]/95 px-3.5"
                >
                  <label htmlFor="sparxie-live-input" className="sr-only">
                    Ketik komentar live
                  </label>
                  <input
                    id="sparxie-live-input"
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="ketik komentar…"
                    maxLength={60}
                    className="font-sparx-mono min-w-0 flex-1 bg-transparent text-[13px] text-[#f7eee5] placeholder-[#d9bfb6]/75 focus:outline-none"
                  />
                  <div className="flex shrink-0 items-center gap-2.5">
                    {commentInput.trim() && (
                      <button
                        type="submit"
                        className="font-sparx-pixel cursor-pointer rounded bg-[#ff4fd8] px-2.5 py-1 text-[12px] font-bold text-[#281311] transition-transform hover:scale-105"
                      >
                        KIRIM
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={triggerHeartBurst}
                      aria-label="Kirim like hati pixel"
                      title="Kirim Like"
                      className="cursor-pointer p-1 transition-transform hover:scale-125 active:scale-95"
                    >
                      <PixelHeart color="#ff4fd8" width={22} height={19} />
                    </button>
                    <button
                      type="button"
                      onClick={triggerGiftAlert}
                      aria-label="Kirim hadiah Kartu As"
                      title="Kirim Kartu As"
                      className="cursor-pointer p-1 transition-transform hover:scale-125 active:scale-95"
                    >
                      <PixelGift size={21} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* ================= TILTED MARQUEE RIBBON ================= */}
      {!isSparxie ? (
        <div
          aria-hidden="true"
          className="relative z-20 -mx-12 mt-2 rotate-[4.2deg] overflow-hidden border-y-[3px] border-[#150f19] bg-[#8c2c47] shadow-[0_10px_26px_rgba(8,2,5,0.48)] sm:rotate-[4.6deg]"
        >
          <div className="h-[14px] w-full bg-[#56242d]" />
          <div className="animate-marquee py-3">
            {Array.from({ length: 8 }).map((_, groupIdx) => (
              <div key={groupIdx} className="flex items-center">
                {SPARKLE_MARQUEE_WORDS.map((word) => (
                  <div
                    key={`${groupIdx}-${word}`}
                    className="flex items-center gap-[22px] pr-[22px]"
                  >
                    <span className="font-fauna text-[22px] sm:text-[24px] leading-[38.4px] tracking-[1.44px] whitespace-nowrap text-[#fff0e7]">
                      {word}
                    </span>
                    <img
                      src={ASSETS.iconFourStar}
                      alt=""
                      width={22}
                      height={22}
                      className="size-[22px] shrink-0"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="h-[14px] w-full bg-[#56242d]" />
        </div>
      ) : (
        <div className="relative z-20 pt-2">
          <div
            aria-hidden="true"
            className="relative -mx-12 rotate-[3deg] overflow-hidden border-y-[3px] border-[#120808] bg-[#f1e0d6] py-5 shadow-[0_10px_26px_rgba(8,2,5,0.45)]"
          >
            <div
              className="absolute inset-x-0 top-0 h-[5px]"
              style={{
                backgroundImage: "linear-gradient(90deg, #4de8ff 0%, #ff4fd8 100%)",
              }}
            />
            <div className="animate-marquee">
              {Array.from({ length: 6 }).map((_, groupIdx) => (
                <div key={groupIdx} className="flex items-center">
                  {SPARXIE_MARQUEE_ITEMS.map((entry) => (
                    <div
                      key={`${groupIdx}-${entry.word}`}
                      className="font-sparx-mono flex items-center gap-9 pr-9 text-[22px] sm:text-[25px] font-bold tracking-[0.12em] whitespace-nowrap text-[#5a1a28]"
                    >
                      <span>{entry.word}</span>
                      <span className="text-[#a73346]">{entry.suit}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div
              className="absolute inset-x-0 bottom-0 h-[5px]"
              style={{
                backgroundImage: "linear-gradient(90deg, #ff4fd8 0%, #4de8ff 100%)",
              }}
            />
          </div>
          <div className="mt-7 text-center">
            <a
              href="#about"
              className="font-sparx-pixel inline-block text-[14px] tracking-[0.1em] text-[#4de8ff] transition-opacity hover:opacity-80"
            >
              ▼ TURUN KE LUBANG KELINCI
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
