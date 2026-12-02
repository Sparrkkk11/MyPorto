"use client";

import React, { useState } from "react";
import { ASSETS, CONTACT_CONTENT, type ThemeMode } from "@/data/portfolioData";
import { PixelGift, PocketWatchIcon, SparxWindowPips } from "./PixelIcons";

interface ContactFooterSectionProps {
  theme: ThemeMode;
}

export function ContactFooterSection({ theme }: ContactFooterSectionProps) {
  const isSparxie = theme === "sparxie";
  const [name, setName] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = name.trim() || "teman";
    setFeedback(
      `Terima kasih, ${displayName}! Draf pesan siap diteruskan untuk kolaborasi.`
    );
    setName("");
    setSender("");
    setMessage("");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <>
      {/* ================= 06. CONTACT SECTION (Figma 1:1127 Framed Stage) ================= */}
      <section
        id="contact"
        className={`relative mt-16 scroll-mt-6 py-10 sm:py-[42px] ${
          isSparxie
            ? "border-y-[3px] border-[#120808] bg-[#1c0c0d]"
            : "bg-[#dfb78d]"
        }`}
      >
        {isSparxie && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[4px]"
            style={{
              backgroundImage: "linear-gradient(90deg, #ff4fd8 0%, #4de8ff 100%)",
            }}
          />
        )}

        <div className="mx-auto max-w-[1240px] px-4 sm:px-7 lg:pr-[74px]">
          <div
            className={`overflow-hidden rounded-[14px] border-2 ${
              isSparxie
                ? "border-[#c89a8f] bg-[#291f24] shadow-[10px_10px_0_#120808]"
                : "border-[#8a6a74] bg-[#2d1826] shadow-[0_18px_46px_rgba(20,6,12,0.45)]"
            }`}
          >
            {isSparxie && (
              <div
                className="flex h-[42px] items-center justify-between px-4"
                style={{
                  backgroundImage:
                    "linear-gradient(100deg, #f7eee5 55%, #e2c4bb 100%)",
                }}
              >
                <span className="font-sparx-mono text-[13.5px] font-bold text-[#5a1a28]">
                  06_ruang_kolaborasi.exe
                </span>
                <SparxWindowPips />
              </div>
            )}

            <div className="p-6 sm:p-[38px]">
              {/* Heading Row */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p
                    className={
                      isSparxie
                        ? "font-sparx-mono text-[14px] tracking-[0.14em] text-[#e8b8a8] uppercase"
                        : "font-fauna text-[15px] leading-[24px] tracking-[1.8px] text-[#d5b89b] uppercase"
                    }
                  >
                    // 06 · kontak
                  </p>
                  <h2
                    className={
                      isSparxie
                        ? "font-sparx-display mt-1.5 text-[46px] sm:text-[62px] leading-none text-[#f7eee5]"
                        : "font-cinzel-bold mt-1.5 text-[36px] sm:text-[52px] lg:text-[61.44px] leading-[1.02] tracking-[-0.045em] text-[#fff0e7] uppercase"
                    }
                  >
                    SAATNYA MEMBUKA TOPENG
                  </h2>
                </div>

                {isSparxie && (
                  <span className="font-sparx-pixel inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#ffe14d] bg-[#180d11] px-3.5 py-1.5 text-[13px] text-[#ffe14d]">
                    <PocketWatchIcon size={14} />
                    aku telat, balas segera!
                  </span>
                )}
              </div>

              {/* Two-Column Contact Grid (Figma 1:1127 node 25:3) */}
              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Left Card: Character Illustration + 2x2 Social Links */}
                <div
                  className={`flex flex-col justify-between gap-6 rounded-[10px] border-2 p-5 sm:pt-8 sm:pb-6 ${
                    isSparxie
                      ? "border-[#c89a8f]/80 bg-[#1c1115]"
                      : "border-[#8a6a74] bg-[rgba(16,6,11,0.52)]"
                  }`}
                >
                  {/* Character Stage */}
                  <div className="relative flex min-h-[290px] sm:min-h-[340px] items-center justify-center rounded-[10px] bg-[#67273a] px-4 pt-4">
                    {isSparxie ? (
                      <img
                        src={ASSETS.sparxieChibi}
                        alt="Ilustrasi karakter chibi Sparxie bersama jamur kelinci"
                        className="animate-chibi-bob pointer-events-none relative -mt-8 h-[310px] sm:h-[345px] w-auto object-contain drop-shadow-[0_14px_28px_rgba(12,3,8,0.65)]"
                      />
                    ) : (
                      <img
                        src={ASSETS.sparkleGiftChibi}
                        alt="Ilustrasi karakter Sparkle membawa kotak hadiah"
                        className="animate-chibi-bob pointer-events-none relative -mt-8 h-[310px] sm:h-[345px] w-auto object-contain drop-shadow-[0_14px_28px_rgba(12,3,8,0.65)]"
                      />
                    )}
                  </div>

                  {/* 2x2 Contact Tiles */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <a
                      href={CONTACT_CONTENT.instagramUrl}
                      target={
                        CONTACT_CONTENT.instagramUrl.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        CONTACT_CONTENT.instagramUrl.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={`flex flex-col justify-between rounded-[10px] border-2 px-4 py-3 transition-transform hover:-translate-y-0.5 ${
                        isSparxie
                          ? "font-sparx-mono border-[#c89a8f]/75 bg-[#291f24]"
                          : "border-[#8a6a74] bg-[rgba(16,6,11,0.52)] hover:border-[#d5b89b]"
                      }`}
                    >
                      <span className="font-consolas-bold text-[14px] text-[#fff0e7]">
                        Instagram
                      </span>
                      <span className="font-consolas-regular text-[14px] text-[#e0c8cc]">
                        {CONTACT_CONTENT.instagramHandle} ↗
                      </span>
                    </a>

                    <a
                      href={CONTACT_CONTENT.linkedinUrl}
                      target={
                        CONTACT_CONTENT.linkedinUrl.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        CONTACT_CONTENT.linkedinUrl.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={`flex flex-col justify-between rounded-[10px] border-2 px-4 py-3 transition-transform hover:-translate-y-0.5 ${
                        isSparxie
                          ? "font-sparx-mono border-[#c89a8f]/75 bg-[#291f24]"
                          : "border-[#8a6a74] bg-[rgba(16,6,11,0.52)] hover:border-[#d5b89b]"
                      }`}
                    >
                      <span className="font-consolas-bold text-[14px] text-[#fff0e7]">
                        LinkedIn
                      </span>
                      <span className="font-consolas-regular text-[14px] text-[#e0c8cc]">
                        {CONTACT_CONTENT.linkedinLabel} ↗
                      </span>
                    </a>

                    <a
                      href={CONTACT_CONTENT.githubUrl}
                      target={
                        CONTACT_CONTENT.githubUrl.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        CONTACT_CONTENT.githubUrl.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={`flex flex-col justify-between rounded-[10px] border-2 px-4 py-3 transition-transform hover:-translate-y-0.5 ${
                        isSparxie
                          ? "font-sparx-mono border-[#c89a8f]/75 bg-[#291f24]"
                          : "border-[#8a6a74] bg-[rgba(16,6,11,0.52)] hover:border-[#d5b89b]"
                      }`}
                    >
                      <span className="font-consolas-bold text-[14px] text-[#fff0e7]">
                        GitHub
                      </span>
                      <span
                        className={`font-consolas-regular text-[14px] ${
                          isSparxie ? "text-[#4de8ff]" : "text-[#d5b89b]"
                        }`}
                      >
                        {CONTACT_CONTENT.githubHandle} ↗
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      title="Klik untuk menyalin alamat email"
                      className={`flex cursor-pointer flex-col items-start justify-between rounded-[10px] border-2 border-dashed px-4 py-3 text-left transition-colors ${
                        isSparxie
                          ? "font-sparx-mono border-[#c89a8f]/75 bg-[#291f24] hover:border-[#ff4fd8]"
                          : "border-[#8a6a74] bg-[rgba(16,6,11,0.52)] hover:border-[#d5b89b]"
                      }`}
                    >
                      <span className="font-consolas-bold text-[14px] text-[#fff0e7]">
                        Email {copiedEmail ? "· Tersalin!" : ""}
                      </span>
                      <span className="font-consolas-regular text-[14px] text-[#e0c8cc]">
                        {CONTACT_CONTENT.email}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Right Card: Contact Form */}
                <div
                  className={`flex items-center rounded-[10px] border-2 p-6 sm:p-10 ${
                    isSparxie
                      ? "border-[#c89a8f]/80 bg-[#1c1115]"
                      : "border-[#8a6a74] bg-[rgba(16,6,11,0.5)]"
                  }`}
                >
                  <form
                    onSubmit={handleSubmit}
                    className="flex w-full flex-col gap-3.5"
                  >
                    <label className="block">
                      <span className="sr-only">Nama kamu</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama kamu"
                        className={`h-[49px] w-full rounded-[10px] border-2 px-3.5 text-[15px] focus:outline-none ${
                          isSparxie
                            ? "font-sparx-body border-[#c89a8f]/75 bg-[#120a0d] text-[#f7eee5] placeholder-[#d9bfb6]/70 focus:border-[#4de8ff]"
                            : "font-rethink-medium border-[#8a6a74] bg-[rgba(12,4,8,0.62)] text-[#fff0e7] placeholder-[#e0c8cc]/80 focus:border-[#ebc78d]"
                        }`}
                      />
                    </label>

                    <label className="block">
                      <span className="sr-only">Email / kontak balasan</span>
                      <input
                        type="text"
                        required
                        value={sender}
                        onChange={(e) => setSender(e.target.value)}
                        placeholder="Email / kontak balasan"
                        className={`h-[49px] w-full rounded-[10px] border-2 px-3.5 text-[15px] focus:outline-none ${
                          isSparxie
                            ? "font-sparx-body border-[#c89a8f]/75 bg-[#120a0d] text-[#f7eee5] placeholder-[#d9bfb6]/70 focus:border-[#4de8ff]"
                            : "font-rethink-medium border-[#8a6a74] bg-[rgba(12,4,8,0.62)] text-[#fff0e7] placeholder-[#e0c8cc]/80 focus:border-[#ebc78d]"
                        }`}
                      />
                    </label>

                    <label className="block">
                      <span className="sr-only">Pesan kolaborasi</span>
                      <textarea
                        required
                        rows={7}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ceritakan singkat ide, riset, atau kolaborasi yang ingin dibahas..."
                        className={`min-h-[214px] w-full resize-y rounded-[10px] border-2 p-3.5 text-[15px] leading-[22px] focus:outline-none ${
                          isSparxie
                            ? "font-sparx-body border-[#c89a8f]/75 bg-[#120a0d] text-[#f7eee5] placeholder-[#d9bfb6]/70 focus:border-[#4de8ff]"
                            : "font-rethink-medium border-[#8a6a74] bg-[rgba(12,4,8,0.62)] text-[#fff0e7] placeholder-[#e0c8cc]/80 focus:border-[#ebc78d]"
                        }`}
                      />
                    </label>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      {isSparxie ? (
                        <button
                          type="submit"
                          className="font-sparx-mono inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-[8px] border-2 border-[#c89a8f] bg-[#f7eee5] px-6 text-[16px] font-bold text-[#5a1a28] shadow-[4px_4px_0_#0e0606] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                        >
                          <PixelGift
                            boxColor="#a73346"
                            ribbonColor="#f7eee5"
                            size={17}
                          />
                          <span>Kirim pesan</span>
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="font-consolas-bold inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-[10px] border-2 border-[#150f19] bg-[#ead2bd] px-6 text-[16px] tracking-[0.48px] text-[#321522] shadow-[5px_5px_0_#150f19] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#150f19]"
                        >
                          <span>Kirim pesan</span>
                          <img
                            src={ASSETS.iconSendArrow}
                            alt=""
                            width={17}
                            height={17}
                            className="size-[17px]"
                          />
                        </button>
                      )}

                      {feedback && (
                        <p
                          role="status"
                          className={
                            isSparxie
                              ? "font-sparx-pixel text-[13.5px] text-[#4de8ff]"
                              : "font-consolas-regular text-[13.5px] text-[#ebc78d]"
                          }
                        >
                          {feedback}
                        </p>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 pt-7 pb-10 sm:px-8 lg:pr-[74px]">
        <div className="flex items-center gap-2.5">
          {isSparxie ? (
            <span className="text-[18px] text-[#ff4fd8]" aria-hidden="true">
              ♠︎
            </span>
          ) : (
            <img
              src={ASSETS.iconSakuraFooter}
              alt=""
              width={20}
              height={20}
              className="size-[20px]"
            />
          )}
          <span
            className={
              isSparxie
                ? "font-sparx-mono text-[14px] font-bold text-[#f7eee5]"
                : "font-consolas-bold text-[14px] leading-[22.4px] text-[#e0c8cc]"
            }
          >
            {CONTACT_CONTENT.footerName}
          </span>
        </div>

        <p
          className={
            isSparxie
              ? "font-sparx-body max-w-[560px] text-[14px] leading-[22.4px] text-[#d9c3ba]"
              : "font-rethink-regular max-w-[560px] text-[14px] leading-[22.4px] text-[#e0c8cc]"
          }
        >
          {CONTACT_CONTENT.footerDisclaimer}
        </p>
      </footer>
    </>
  );
}
