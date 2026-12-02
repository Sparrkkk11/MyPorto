"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ASSETS, type ThemeMode } from "@/data/portfolioData";
import { HeaderHero } from "./HeaderHero";
import { AboutSection } from "./AboutSection";
import { EducationSection } from "./EducationSection";
import { ExperienceSection } from "./ExperienceSection";
import { SkillsArchiveSection } from "./SkillsArchiveSection";
import { WorkCollectionSection } from "./WorkCollectionSection";
import { ContactFooterSection } from "./ContactFooterSection";
import { ThemeScrollControl } from "./ThemeScrollControl";

const SECTION_IDS = [
  "about",
  "education",
  "experience",
  "skills",
  "work",
  "contact",
];

export function PortfolioApp() {
  const [theme, setTheme] = useState<ThemeMode>("sparkle");
  const [themeHydrated, setThemeHydrated] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [activeLevel, setActiveLevel] = useState<number>(1);
  const [isMaskDocked, setIsMaskDocked] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const navMaskSlotRef = useRef<HTMLDivElement | null>(null);
  const lastScrollMaskRectRef = useRef<DOMRect | null>(null);

  // Synchronously read saved theme BEFORE browser paint to eliminate Sparkle -> Sparxie flash
  useLayoutEffect(() => {
    try {
      const saved: ThemeMode =
        localStorage.getItem("hazel-profile-theme") === "sparxie"
          ? "sparxie"
          : "sparkle";
      setTheme(saved);
      document.documentElement.setAttribute("data-initial-theme", saved);
    } catch {
      // Ignore storage access errors
    }
    setThemeHydrated(true);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "sparkle" ? "sparxie" : "sparkle";
      try {
        localStorage.setItem("hazel-profile-theme", next);
        document.documentElement.setAttribute("data-initial-theme", next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  };

  // Sync document theme attributes, meta color & dynamic theme favicon
  useEffect(() => {
    document.documentElement.setAttribute("data-scroll-controls", "");
    document.body.setAttribute("data-theme-bg", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "sparxie" ? "#281311" : "#1e0914");
    }

    const iconHref =
      theme === "sparxie" ? "/favicon-sparxie.png" : "/favicon-sparkle.png";
    const iconLinks = document.querySelectorAll<HTMLLinkElement>(
      'link[rel*="icon"]'
    );
    if (iconLinks.length > 0) {
      iconLinks.forEach((link) => {
        link.type = "image/png";
        link.href = iconHref;
      });
    } else {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.href = iconHref;
      document.head.appendChild(link);
    }
  }, [theme]);

  // Track active navigation section & header offscreen state for docked mask
  useEffect(() => {
    const onScroll = () => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        setIsMaskDocked(rect.bottom <= 0);
      }

      const pivot = window.scrollY + window.innerHeight * 0.34;
      let currentHash = "";
      let level = 1;
      SECTION_IDS.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pivot) {
          currentHash = `#${id}`;
          level = idx + 1;
        }
      });
      setActiveSection(currentHash);
      setActiveLevel(level);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isSparxie = theme === "sparxie";

  return (
    <div
      id="portfolio"
      data-theme={theme}
      data-theme-hydrated={themeHydrated ? "true" : "false"}
      className={`relative min-h-dvh w-full overflow-x-clip ${
        isSparxie
          ? "sparxie-stage-bg text-[#f7eee5]"
          : "sparkle-stage-bg text-[#fff0e7]"
      }`}
    >
      {/* Sparkle Seigaiha Gold Wave Pattern + Vignette Overlay */}
      {!isSparxie && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.26]"
            style={{
              backgroundImage: `url("${ASSETS.seigaihaPattern}")`,
              backgroundRepeat: "repeat",
              backgroundSize: "60px 30px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 85% 50% at 50% 50%, rgba(10,3,7,0) 55%, rgba(10,3,7,0.68) 100%)",
            }}
          />
        </>
      )}

      {/* Main Sections (no z-index stacking context so section mix-blend-mode blends with stage bg) */}
      <div>
        <HeaderHero
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          headerRef={headerRef}
          isMaskDocked={isMaskDocked}
          navMaskSlotRef={navMaskSlotRef}
          lastScrollMaskRectRef={lastScrollMaskRectRef}
        />
        <main>
          <AboutSection theme={theme} />
          <EducationSection theme={theme} />
          <ExperienceSection theme={theme} />
          <SkillsArchiveSection theme={theme} />
          <WorkCollectionSection theme={theme} />
          <ContactFooterSection theme={theme} />
        </main>
      </div>

      {/* Right-edge Docked Theme Mask, Hammer & Sparxie Level Gauge */}
      <ThemeScrollControl
        theme={theme}
        onToggleTheme={toggleTheme}
        visible={isMaskDocked}
        activeLevel={activeLevel}
        navMaskSlotRef={navMaskSlotRef}
        lastScrollMaskRectRef={lastScrollMaskRectRef}
      />
    </div>
  );
}
