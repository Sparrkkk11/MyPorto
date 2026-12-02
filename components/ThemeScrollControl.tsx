"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ASSETS, type ThemeMode } from "@/data/portfolioData";

interface ThemeScrollControlProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  visible: boolean;
  activeLevel: number; // 1..6
  navMaskSlotRef: React.RefObject<HTMLDivElement | null>;
  lastScrollMaskRectRef: React.RefObject<DOMRect | null>;
}

export function ThemeScrollControl({
  theme,
  onToggleTheme,
  visible,
  activeLevel,
  navMaskSlotRef,
  lastScrollMaskRectRef,
}: ThemeScrollControlProps) {
  const isSparxie = theme === "sparxie";
  const railRef = useRef<HTMLDivElement | null>(null);
  const maskButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasVisibleRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [isStriking, setIsStriking] = useState(false);

  const dragInfoRef = useRef<{
    active: boolean;
    moved: boolean;
    startY: number;
  }>({ active: false, moved: false, startY: 0 });

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const range = Math.max(0, doc.scrollHeight - doc.clientHeight);
      if (range <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / range)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Track last rect of docked mask for smooth return animation to navbar
  useEffect(() => {
    if (!visible) return;
    const syncRect = () => {
      if (maskButtonRef.current) {
        lastScrollMaskRectRef.current =
          maskButtonRef.current.getBoundingClientRect();
      }
    };
    syncRect();
    window.addEventListener("scroll", syncRect, { passive: true });
    window.addEventListener("resize", syncRect);
    return () => {
      window.removeEventListener("scroll", syncRect);
      window.removeEventListener("resize", syncRect);
    };
  }, [visible, lastScrollMaskRectRef]);

  // FLIP animation when mask docks from navbar slot to scrollbar
  useLayoutEffect(() => {
    const wasVisible = wasVisibleRef.current;
    wasVisibleRef.current = visible;
    if (wasVisible || !visible) return;

    const btn = maskButtonRef.current;
    const fromSlot = navMaskSlotRef.current;
    if (!btn || !fromSlot) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const fromRect = fromSlot.getBoundingClientRect();
    const toRect = btn.getBoundingClientRect();
    const dx = fromRect.left - toRect.left;
    const dy = fromRect.top - toRect.top;

    btn.animate(
      [
        {
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(1.06) rotate(-12deg)`,
        },
        { transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)" },
      ],
      {
        duration: 460,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      }
    );
  }, [visible, navMaskSlotRef]);

  const scrollToClientY = (clientY: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const thumbSize = 56;
    const travel = Math.max(1, rect.height - thumbSize);
    const ratio = Math.min(
      1,
      Math.max(0, (clientY - rect.top - thumbSize / 2) / travel)
    );
    const doc = document.documentElement;
    const range = Math.max(0, doc.scrollHeight - doc.clientHeight);
    window.scrollTo({ top: ratio * range, behavior: "instant" });
  };

  const handleMaskPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    dragInfoRef.current = {
      active: true,
      moved: false,
      startY: e.clientY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleMaskPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragInfoRef.current.active) return;
    if (Math.abs(e.clientY - dragInfoRef.current.startY) > 5) {
      dragInfoRef.current.moved = true;
    }
    if (dragInfoRef.current.moved) {
      scrollToClientY(e.clientY);
    }
  };

  const handleMaskPointerUp = () => {
    if (!dragInfoRef.current.active) return;
    const wasDrag = dragInfoRef.current.moved;
    dragInfoRef.current.active = false;
    if (!wasDrag) {
      onToggleTheme();
    }
  };

  const handleHammerClick = () => {
    if (isStriking) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    setIsStriking(true);
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 220);
    window.setTimeout(() => {
      setIsStriking(false);
    }, 580);
  };

  if (!visible && !isStriking) return null;

  return (
    <div
      className={`fixed top-4 right-1.5 bottom-[84px] z-50 flex w-[58px] flex-col items-center select-none ${
        isStriking ? "is-striking" : ""
      }`}
    >
      {/* Sparxie Level 01-06 Neon Readout at Top of Right Gauge */}
      {isSparxie && (
        <div className="font-sparx-pixel mb-2 rounded border border-[#4de8ff]/70 bg-[#180d11]/95 px-1.5 py-0.5 text-[10px] tracking-wider text-[#4de8ff] shadow-[0_0_10px_rgba(77,232,255,0.28)]">
          LVL 0{activeLevel}
        </div>
      )}

      {/* SVG ClipPath for Sparxie Hammer */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="sparxie-hammer-clip" clipPathUnits="userSpaceOnUse">
            <path d="M1274 187C1281 169 1302 160 1323 164c28 4 55 25 76 57 25 34 35 65 52 88 23-6 43-32 65-50 23-19 63-21 86-8 24 12 24 36 42 61 19 26 47 34 58 61 10 24 10 58 21 81 20 21 20 56 9 83-20 43-91 79-154 112 17 12 33 20 35 31l-12 31-44 38-16 3-29 43c-19 17-49 11-65-12l-27-49c-28 15-61 17-92 7L1331 773 1307 790 1260 801 1237 821 1214 864 1181 877 1156 903 1128 929 1116 951 1092 967 1066 1002 1015 1050 735 1350 713 1378 693 1400 675 1420 658 1441 649 1461 674 1481 703 1470 738 1478 728 1490C670 1527 608 1614 566 1682L555 1650C581 1598 622 1544 655 1512L621 1479 609 1486 595 1500 548 1550 532 1567 500 1600 453 1650 425 1680 413 1700 404 1720 386 1741C397 1781 371 1827 330 1837 289 1847 252 1822 244 1789 235 1752 255 1720 291 1704 303 1698 318 1695 331 1694L347 1680 362 1664 376 1663 392 1650 439 1600 486 1550 531 1500 550 1481 568 1460 562 1441 555 1420 571 1400 600 1370 608 1364 635 1382 649 1371 659 1361 672 1350 953 1050 985 1016 985 1007 997 1000 1044 950 1063 929 1086 900 1114 878 1124 859 1145 850 1153 812 1180 800 1209 772 1219 750 1226 708 1241 686 1262 687 1260 650 1263 609C1231 598 1204 578 1199 554L1197 534 1217 504 1228 505 1254 447 1252 443 1277 414 1299 413C1315 392 1329 396 1338 423L1347 349C1350 313 1321 282 1296 251 1278 230 1267 209 1274 187Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Scroll Rail */}
      <div
        ref={railRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            scrollToClientY(e.clientY);
          }
        }}
        role="scrollbar"
        aria-controls="portfolio"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        tabIndex={0}
        className="relative w-full flex-1 cursor-ns-resize"
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-[28px] bottom-[28px] left-1/2 w-[4px] -translate-x-1/2 rounded-full ${
            isSparxie
              ? "bg-[#35191a] shadow-[0_0_0_1px_rgba(77,232,255,0.4)]"
              : "bg-[#3f2938] shadow-[0_0_0_1px_rgba(172,133,118,0.52)]"
          }`}
        />

        {/* Docked Draggable Mask + Hammer Follower */}
        <div
          style={{
            top: `calc(${progress * 100}% - ${progress * 56}px)`,
          }}
          className="absolute left-0 flex w-[58px] flex-col items-center"
        >
          <button
            ref={maskButtonRef}
            type="button"
            onPointerDown={handleMaskPointerDown}
            onPointerMove={handleMaskPointerMove}
            onPointerUp={handleMaskPointerUp}
            aria-label={
              isSparxie
                ? "Klik ganti ke tema Sparkle, atau seret untuk menggulir"
                : "Klik ganti ke tema Sparxie, atau seret untuk menggulir"
            }
            title="Klik: ganti tema · Seret: gulir halaman"
            className=" flex size-[54px] cursor-grab items-center justify-center border-0 bg-transparent p-1 active:cursor-grabbing"
          >
            <img
              src={isSparxie ? ASSETS.rabbitMask : ASSETS.sparkleMask}
              alt=""
              draggable={false}
              className="mask-thumb-el size-full object-contain drop-shadow-[0_3px_5px_#12080d] transition-transform hover:scale-110"
            />
          </button>

          <button
            type="button"
            onClick={handleHammerClick}
            aria-label="Pukul topeng untuk kembali ke atas"
            title="Kembali ke atas"
            className="mt-1 flex size-[52px] cursor-pointer items-center justify-center border-0 bg-transparent p-1"
          >
            {isSparxie ? (
              <svg
                viewBox="240 150 1540 1700"
                aria-hidden="true"
                className="hammer-art-el size-full origin-[82%_82%] drop-shadow-[1px_3px_4px_#140708] transition-transform hover:-rotate-12"
              >
                <g transform="translate(2000 0) scale(-1 1)">
                  <image
                    href={ASSETS.hammerSparxie}
                    width="2000"
                    height="2000"
                    clipPath="url(#sparxie-hammer-clip)"
                  />
                </g>
              </svg>
            ) : (
              <img
                src={ASSETS.hammerSparkle}
                alt=""
                draggable={false}
                className="hammer-art-el size-full origin-[82%_82%] object-contain drop-shadow-[1px_3px_4px_#1b111a] transition-transform hover:-rotate-12"
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
