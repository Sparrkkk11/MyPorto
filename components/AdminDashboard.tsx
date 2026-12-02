"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  type AboutCardItem,
  type ContactContent,
  type EducationMilestone,
  type ExperienceItem,
  type HeroContent,
  type PortfolioContent,
  type SkillArchiveLayer,
  type WorkProject,
} from "@/data/portfolioData";

type AdminSectionId =
  | "hero"
  | "about"
  | "education"
  | "experience"
  | "skills"
  | "work"
  | "contact";

const SUIT_CHAR_MAP: Record<WorkProject["cardSuit"], string> = {
  spade: "♠︎",
  heart: "♥︎",
  diamond: "♦︎",
  club: "♣︎",
};

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500";

const labelClass =
  "mb-1.5 block text-xs font-semibold tracking-wide text-neutral-700 uppercase";

export function AdminDashboard() {
  const [content, setContent] = useState<PortfolioContent>(
    DEFAULT_PORTFOLIO_CONTENT
  );
  const [editable, setEditable] = useState<boolean>(false);
  const [environment, setEnvironment] = useState<string>("loading");
  const [activeSection, setActiveSection] = useState<AdminSectionId>("hero");
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);
  const [dirty, setDirty] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadFromServer = useCallback(async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/portofolio", { cache: "no-store" });
      const json = await res.json();
      if (json?.data) {
        setContent(json.data);
      }
      setEditable(Boolean(json?.editable));
      setEnvironment(String(json?.environment ?? "unknown"));
      setDirty(false);
    } catch {
      setStatusMessage({
        type: "error",
        text: "Gagal memuat data dari /api/portofolio.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFromServer();
  }, [loadFromServer]);

  const updateContent = (
    updater: (prev: PortfolioContent) => PortfolioContent
  ) => {
    if (!editable) return;
    setContent((prev) => updater(prev));
    setDirty(true);
    setStatusMessage(null);
  };

  const handleSave = async () => {
    if (!editable || saving) return;
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/portofolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: json?.error ?? "Gagal menyimpan perubahan.",
        });
        return;
      }
      setDirty(false);
      setStatusMessage({
        type: "success",
        text:
          json?.message ??
          "Tersimpan ke data/portfolio.json. Silakan git commit & push untuk memperbarui Vercel.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Terjadi kesalahan jaringan saat menyimpan.",
      });
    } finally {
      setSaving(false);
    }
  };

  /* -------------------- HERO HANDLERS -------------------- */
  const updateHero = (patch: Partial<HeroContent>) => {
    updateContent((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }));
  };

  /* -------------------- ABOUT HANDLERS -------------------- */
  const updateAboutItem = (index: number, patch: Partial<AboutCardItem>) => {
    updateContent((prev) => {
      const next = [...prev.about];
      next[index] = { ...next[index], ...patch };
      return { ...prev, about: next };
    });
  };

  /* -------------------- EDUCATION HANDLERS -------------------- */
  const addEducation = () => {
    const newEdu: EducationMilestone = {
      id: `edu-${Date.now()}`,
      institution: "NAMA INSTITUSI",
      sparxFile: "akademik_baru.edu",
      status: "AKTIF",
      period: "2025 – Sekarang",
      sparxPeriod: "2025 – SEKARANG",
      degree: "Jurusan / Gelar",
      summary: "Ringkasan pembelajaran dan fokus utama.",
      detailNote: "Catatan proyek atau pencapaian akademik.",
      tagsHeading: "Kompetensi Utama",
      tags: ["Kompetensi 1", "Kompetensi 2"],
      trackPercent: 50,
    };
    updateContent((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const updateEducationItem = (
    index: number,
    patch: Partial<EducationMilestone>
  ) => {
    updateContent((prev) => {
      const next = [...prev.education];
      next[index] = { ...next[index], ...patch };
      return { ...prev, education: next };
    });
  };

  const removeEducationItem = (index: number) => {
    updateContent((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  /* -------------------- EXPERIENCE HANDLERS -------------------- */
  const addExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: "Peran / Posisi Baru",
      org: "Instansi / Organisasi",
      period: "2025 – Sekarang",
      sparxPeriod: "2025 – SEKARANG",
      isLive: false,
      suitGlyph: "♦︎",
      badgeVariant: "gold",
      bullets: ["Ringkasan pencapaian atau tanggung jawab utama."],
      tags: ["Skill 1", "Skill 2"],
    };
    updateContent((prev) => ({
      ...prev,
      experience: [newExp, ...prev.experience],
    }));
  };

  const updateExperienceItem = (
    index: number,
    patch: Partial<ExperienceItem>
  ) => {
    updateContent((prev) => {
      const next = [...prev.experience];
      next[index] = { ...next[index], ...patch };
      return { ...prev, experience: next };
    });
  };

  const removeExperienceItem = (index: number) => {
    updateContent((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  /* -------------------- SKILLS HANDLERS -------------------- */
  const updateSkillLayer = (
    index: number,
    patch: Partial<SkillArchiveLayer>
  ) => {
    updateContent((prev) => {
      const next = [...prev.skills];
      next[index] = { ...next[index], ...patch };
      return { ...prev, skills: next };
    });
  };

  /* -------------------- WORK HANDLERS -------------------- */
  const addWorkProject = () => {
    const newItem: WorkProject = {
      id: `project-${Date.now()}`,
      title: "Proyek Baru",
      category: "web",
      categoryLabel: "Aplikasi Web",
      year: String(new Date().getFullYear()),
      cardRank: "A",
      cardSuit: "spade",
      suitChar: "♠︎",
      description: "Deskripsi singkat mengenai proyek ini.",
      tags: ["Next.js", "TypeScript"],
      repoUrl: "https://github.com/Hazeldf026",
      repoLabel: "Lihat Repositori",
      artKind: "digilib",
    };
    updateContent((prev) => ({ ...prev, work: [newItem, ...prev.work] }));
  };

  const updateWorkItem = (index: number, patch: Partial<WorkProject>) => {
    updateContent((prev) => {
      const next = [...prev.work];
      next[index] = { ...next[index], ...patch };
      return { ...prev, work: next };
    });
  };

  const removeWorkItem = (index: number) => {
    updateContent((prev) => ({
      ...prev,
      work: prev.work.filter((_, i) => i !== index),
    }));
  };

  const moveWorkItem = (index: number, dir: -1 | 1) => {
    updateContent((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.work.length) return prev;
      const next = [...prev.work];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, work: next };
    });
  };

  const handleUploadWorkImage = async (index: number, file: File) => {
    if (!editable) return;
    setUploadingIdx(index);
    setStatusMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok || !json?.url) {
        setStatusMessage({
          type: "error",
          text: json?.error ?? "Gagal mengunggah gambar proyek.",
        });
        return;
      }
      updateWorkItem(index, { imageUrl: json.url });
      setStatusMessage({
        type: "success",
        text: `Gambar berhasil diunggah ke ${json.url}. Klik "Simpan ke JSON" untuk menyimpan perubahan.`,
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Terjadi kesalahan saat mengunggah gambar.",
      });
    } finally {
      setUploadingIdx(null);
    }
  };

  /* -------------------- CONTACT HANDLERS -------------------- */
  const updateContact = (patch: Partial<ContactContent>) => {
    updateContent((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...patch },
    }));
  };

  const navItems: {
    id: AdminSectionId;
    label: string;
    badge?: number;
  }[] = [
    { id: "hero", label: "Hero Section" },
    { id: "about", label: "About Section", badge: content.about.length },
    { id: "education", label: "Pendidikan", badge: content.education.length },
    { id: "experience", label: "Pengalaman", badge: content.experience.length },
    { id: "skills", label: "Keahlian", badge: content.skills.length },
    { id: "work", label: "Work Collection", badge: content.work.length },
    { id: "contact", label: "Contact Section" },
  ];

  const activeNavLabel =
    navItems.find((n) => n.id === activeSection)?.label ?? "Admin";

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 font-sans text-neutral-900 md:flex-row">
      {/* ================= SIDEBAR (MONOCHROME BLACK) ================= */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-neutral-800 bg-black text-white md:sticky md:top-0 md:h-screen md:w-64 md:border-r md:border-b-0">
        <div>
          {/* Brand Header */}
          <div className="border-b border-neutral-800 px-5 py-5">
            <p className="font-mono text-[11px] tracking-widest text-neutral-400 uppercase">
              Local Git-CMS
            </p>
            <h1 className="mt-1 text-lg font-bold tracking-tight text-white">
              Admin Portofolio
            </h1>
            <div className="mt-3">
              {loading ? (
                <span className="inline-flex items-center rounded border border-neutral-700 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                  MEMUAT...
                </span>
              ) : editable ? (
                <span className="inline-flex items-center gap-1.5 rounded bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-black">
                  <span className="size-1.5 rounded-full bg-black" />
                  LOKAL · EDITABLE
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded border border-neutral-600 bg-neutral-900 px-2.5 py-0.5 font-mono text-[11px] text-neutral-300">
                  READ-ONLY ({environment})
                </span>
              )}
            </div>
          </div>

          {/* Sidebar Navigation */}
          <nav
            aria-label="Menu bagian portofolio"
            className="flex gap-1 overflow-x-auto p-3 md:flex-col md:overflow-x-visible"
          >
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors md:w-full ${
                    active
                      ? "bg-white text-black"
                      : "text-neutral-300 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                        active
                          ? "bg-neutral-200 text-black"
                          : "bg-neutral-800 text-neutral-400"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="hidden border-t border-neutral-800 p-4 md:block">
          <p className="font-mono text-[11px] text-neutral-400">
            Target file:
            <br />
            <span className="text-neutral-200">data/portfolio.json</span>
          </p>
          <Link
            href="/"
            className="mt-3 inline-flex w-full items-center justify-center rounded-md border border-neutral-700 px-3 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-white hover:text-white"
          >
            ← Lihat Portofolio
          </Link>
        </div>
      </aside>

      {/* ================= MAIN CONTENT AREA ================= */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Action Bar */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-black sm:text-lg">
              {activeNavLabel}
            </h2>
            {dirty && editable && (
              <span className="rounded bg-neutral-900 px-2 py-0.5 font-mono text-[11px] text-white">
                Belum disimpan
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex h-9 items-center rounded-md border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-700 hover:border-black hover:text-black md:hidden"
            >
              ← Portofolio
            </Link>
            <button
              type="button"
              onClick={loadFromServer}
              disabled={loading || saving}
              className="inline-flex h-9 cursor-pointer items-center rounded-md border border-neutral-300 bg-white px-3.5 text-xs font-medium text-neutral-800 transition-colors hover:border-black hover:text-black disabled:opacity-50"
            >
              Muat Ulang
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!editable || saving || loading}
              className="inline-flex h-9 cursor-pointer items-center rounded-md bg-black px-4 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-500"
            >
              {saving ? "Menyimpan..." : "Simpan ke JSON"}
            </button>
          </div>
        </header>

        {/* Body */}
        <main className="mx-auto w-full max-w-4xl flex-1 space-y-5 px-5 py-6 sm:px-8">
          {/* Read-Only Banner */}
          {!loading && !editable && (
            <div className="rounded-lg border border-neutral-900 bg-neutral-100 px-4 py-3 text-sm text-neutral-900">
              <strong>Mode Read-Only:</strong> Aplikasi berjalan di lingkungan
              produksi / Vercel sehingga file tidak bisa diubah. Jalankan{" "}
              <code className="rounded bg-neutral-200 px-1.5 py-0.5 font-mono text-xs">
                npm run dev
              </code>{" "}
              di komputer lokal untuk mengedit, lalu{" "}
              <code className="rounded bg-neutral-200 px-1.5 py-0.5 font-mono text-xs">
                git push
              </code>
              .
            </div>
          )}

          {/* Status Message */}
          {statusMessage && (
            <div
              role="status"
              className={`rounded-lg border px-4 py-3 text-sm ${
                statusMessage.type === "success"
                  ? "border-black bg-black text-white"
                  : "border-neutral-900 bg-neutral-200 text-black"
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* ==================== 1. HERO SECTION ==================== */}
          {activeSection === "hero" && (
            <div className="space-y-5">
              <section className="rounded-lg border border-neutral-200 bg-white p-5">
                <h3 className="mb-4 border-b border-neutral-200 pb-2.5 text-sm font-bold text-black uppercase">
                  Identitas &amp; Deskripsi Hero
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Nama Depan (contoh: Hazel Dide)
                    </label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.hero.firstName}
                      onChange={(e) =>
                        updateHero({ firstName: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Nama Belakang (contoh: Febrano)
                    </label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.hero.lastName}
                      onChange={(e) => updateHero({ lastName: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Deskripsi Hero (Tema Sparkle)
                    </label>
                    <textarea
                      rows={3}
                      disabled={!editable}
                      value={content.hero.sparkleDescription}
                      onChange={(e) =>
                        updateHero({ sparkleDescription: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Deskripsi Hero (Tema Sparxie)
                    </label>
                    <textarea
                      rows={3}
                      disabled={!editable}
                      value={content.hero.sparxieDescription}
                      onChange={(e) =>
                        updateHero({ sparxieDescription: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              <section className="rounded-lg border border-neutral-200 bg-white p-5">
                <h3 className="mb-4 border-b border-neutral-200 pb-2.5 text-sm font-bold text-black uppercase">
                  Title di Tape (Marquee Ribbon)
                </h3>
                <div className="space-y-5">
                  <div>
                    <label className={labelClass}>
                      Tape Sparkle (pisahkan koma)
                    </label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.hero.sparkleTapeItems.join(", ")}
                      onChange={(e) =>
                        updateHero({
                          sparkleTapeItems: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className={labelClass}>Tape Sparxie</span>
                      <button
                        type="button"
                        disabled={!editable}
                        onClick={() =>
                          updateHero({
                            sparxieTapeItems: [
                              ...content.hero.sparxieTapeItems,
                              { word: "TEKS BARU", suit: "♠︎" },
                            ],
                          })
                        }
                        className="cursor-pointer rounded border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-800 hover:border-black disabled:opacity-40"
                      >
                        + Tambah Item Tape
                      </button>
                    </div>
                    <div className="space-y-2">
                      {content.hero.sparxieTapeItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            disabled={!editable}
                            value={item.word}
                            onChange={(e) => {
                              const next = [...content.hero.sparxieTapeItems];
                              next[idx] = {
                                ...next[idx],
                                word: e.target.value,
                              };
                              updateHero({ sparxieTapeItems: next });
                            }}
                            className={`${inputClass} flex-1`}
                          />
                          <select
                            disabled={!editable}
                            value={item.suit}
                            onChange={(e) => {
                              const next = [...content.hero.sparxieTapeItems];
                              next[idx] = {
                                ...next[idx],
                                suit: e.target.value,
                              };
                              updateHero({ sparxieTapeItems: next });
                            }}
                            className={`${inputClass} !w-24`}
                          >
                            <option value="♠︎">♠︎</option>
                            <option value="♥︎">♥︎</option>
                            <option value="♦︎">♦︎</option>
                            <option value="♣︎">♣︎</option>
                          </select>
                          <button
                            type="button"
                            disabled={
                              !editable ||
                              content.hero.sparxieTapeItems.length <= 1
                            }
                            onClick={() =>
                              updateHero({
                                sparxieTapeItems:
                                  content.hero.sparxieTapeItems.filter(
                                    (_, i) => i !== idx
                                  ),
                              })
                            }
                            className="cursor-pointer rounded border border-neutral-300 px-2.5 py-2 text-xs text-neutral-700 hover:border-black hover:text-black disabled:opacity-35"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ==================== 2. ABOUT SECTION ==================== */}
          {activeSection === "about" && (
            <div className="space-y-4">
              {content.about.map((item, idx) => (
                <section
                  key={item.id}
                  className="rounded-lg border border-neutral-200 bg-white p-5"
                >
                  <h3 className="mb-4 border-b border-neutral-200 pb-2 text-sm font-bold text-black">
                    Kartu #{idx + 1} · {item.title}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className={labelClass}>Judul Bagian</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={item.title}
                        onChange={(e) =>
                          updateAboutItem(idx, { title: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Isi Teks</label>
                      <textarea
                        rows={3}
                        disabled={!editable}
                        value={item.body}
                        onChange={(e) =>
                          updateAboutItem(idx, { body: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* ==================== 3. EDUCATION SECTION ==================== */}
          {activeSection === "education" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-neutral-600">
                  Total {content.education.length} riwayat pendidikan.
                </p>
                <button
                  type="button"
                  disabled={!editable}
                  onClick={addEducation}
                  className="cursor-pointer rounded-md border border-black bg-black px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-200 disabled:text-neutral-500"
                >
                  + Tambah Pendidikan
                </button>
              </div>

              {content.education.map((edu, idx) => (
                <article
                  key={edu.id}
                  className="rounded-lg border border-neutral-200 bg-white p-5"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-neutral-200 pb-2.5">
                    <span className="text-sm font-bold text-black">
                      #{idx + 1} · {edu.institution}
                    </span>
                    <button
                      type="button"
                      disabled={!editable || content.education.length <= 1}
                      onClick={() => removeEducationItem(idx)}
                      className="cursor-pointer rounded border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:border-black hover:text-black disabled:opacity-35"
                    >
                      Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Nama Institusi</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={edu.institution}
                        onChange={(e) =>
                          updateEducationItem(idx, {
                            institution: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Status</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={edu.status}
                        onChange={(e) =>
                          updateEducationItem(idx, { status: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Gelar / Jurusan</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={edu.degree}
                        onChange={(e) =>
                          updateEducationItem(idx, { degree: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={labelClass}>Periode</label>
                        <input
                          type="text"
                          disabled={!editable}
                          value={edu.period}
                          onChange={(e) =>
                            updateEducationItem(idx, {
                              period: e.target.value,
                              sparxPeriod: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Posisi Rel (%)</label>
                        <input
                          type="number"
                          min={5}
                          max={95}
                          disabled={!editable}
                          value={edu.trackPercent}
                          onChange={(e) =>
                            updateEducationItem(idx, {
                              trackPercent: Number(e.target.value) || 50,
                            })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Ringkasan</label>
                      <textarea
                        rows={2}
                        disabled={!editable}
                        value={edu.summary}
                        onChange={(e) =>
                          updateEducationItem(idx, { summary: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Catatan Detail</label>
                      <textarea
                        rows={2}
                        disabled={!editable}
                        value={edu.detailNote}
                        onChange={(e) =>
                          updateEducationItem(idx, {
                            detailNote: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Judul Bagian Tag</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={edu.tagsHeading}
                        onChange={(e) =>
                          updateEducationItem(idx, {
                            tagsHeading: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Tags (pisahkan koma)</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={edu.tags.join(", ")}
                        onChange={(e) =>
                          updateEducationItem(idx, {
                            tags: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ==================== 4. EXPERIENCE SECTION ==================== */}
          {activeSection === "experience" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-neutral-600">
                  Total {content.experience.length} pengalaman.
                </p>
                <button
                  type="button"
                  disabled={!editable}
                  onClick={addExperience}
                  className="cursor-pointer rounded-md border border-black bg-black px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-200 disabled:text-neutral-500"
                >
                  + Tambah Pengalaman
                </button>
              </div>

              {content.experience.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="rounded-lg border border-neutral-200 bg-white p-5"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-neutral-200 pb-2.5">
                    <span className="text-sm font-bold text-black">
                      #{idx + 1} · {exp.role}
                    </span>
                    <button
                      type="button"
                      disabled={!editable}
                      onClick={() => removeExperienceItem(idx)}
                      className="cursor-pointer rounded border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:border-black hover:text-black disabled:opacity-35"
                    >
                      Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Peran / Judul</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={exp.role}
                        onChange={(e) =>
                          updateExperienceItem(idx, { role: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Organisasi / Tempat</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={exp.org}
                        onChange={(e) =>
                          updateExperienceItem(idx, { org: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Periode (Sparkle)</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={exp.period}
                        onChange={(e) =>
                          updateExperienceItem(idx, { period: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Periode (Sparxie)</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={exp.sparxPeriod}
                        onChange={(e) =>
                          updateExperienceItem(idx, {
                            sparxPeriod: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Poin Deskripsi (1 baris = 1 poin)
                      </label>
                      <textarea
                        rows={3}
                        disabled={!editable}
                        value={exp.bullets.join("\n")}
                        onChange={(e) =>
                          updateExperienceItem(idx, {
                            bullets: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Tags (pisahkan koma)</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={exp.tags.join(", ")}
                        onChange={(e) =>
                          updateExperienceItem(idx, {
                            tags: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <label className={labelClass}>Warna Badge</label>
                        <select
                          disabled={!editable}
                          value={exp.badgeVariant}
                          onChange={(e) =>
                            updateExperienceItem(idx, {
                              badgeVariant: e.target
                                .value as ExperienceItem["badgeVariant"],
                            })
                          }
                          className={inputClass}
                        >
                          <option value="gold">Gold</option>
                          <option value="rose">Rose</option>
                          <option value="plum">Plum</option>
                        </select>
                      </div>
                      <label className="flex items-center gap-2 pb-2 text-xs font-medium text-neutral-700">
                        <input
                          type="checkbox"
                          disabled={!editable}
                          checked={Boolean(exp.isLive)}
                          onChange={(e) =>
                            updateExperienceItem(idx, {
                              isLive: e.target.checked,
                            })
                          }
                        />
                        Aktif (Live)
                      </label>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ==================== 5. SKILLS SECTION ==================== */}
          {activeSection === "skills" && (
            <div className="space-y-4">
              {content.skills.map((layer, idx) => (
                <article
                  key={layer.id}
                  className="rounded-lg border border-neutral-200 bg-white p-5"
                >
                  <h3 className="mb-4 border-b border-neutral-200 pb-2.5 text-sm font-bold text-black">
                    Lapisan {idx + 1} · {layer.title}
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Judul Lapisan</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={layer.title}
                        onChange={(e) =>
                          updateSkillLayer(idx, { title: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        Tools / Ekosistem (pisahkan koma)
                      </label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={layer.tools.join(", ")}
                        onChange={(e) =>
                          updateSkillLayer(idx, {
                            tools: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className={labelClass}>
                        Daftar Skill &amp; Persentase
                      </span>
                      <button
                        type="button"
                        disabled={!editable}
                        onClick={() =>
                          updateSkillLayer(idx, {
                            metrics: [
                              ...layer.metrics,
                              { label: "Skill Baru", percent: 70 },
                            ],
                          })
                        }
                        className="cursor-pointer rounded border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-800 hover:border-black disabled:opacity-40"
                      >
                        + Tambah Skill
                      </button>
                    </div>

                    {layer.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          disabled={!editable}
                          value={m.label}
                          onChange={(e) => {
                            const nextMetrics = [...layer.metrics];
                            nextMetrics[mIdx] = {
                              ...nextMetrics[mIdx],
                              label: e.target.value,
                            };
                            updateSkillLayer(idx, { metrics: nextMetrics });
                          }}
                          className={`${inputClass} flex-1`}
                        />
                        <input
                          type="number"
                          min={0}
                          max={100}
                          disabled={!editable}
                          value={m.percent}
                          onChange={(e) => {
                            const nextMetrics = [...layer.metrics];
                            nextMetrics[mIdx] = {
                              ...nextMetrics[mIdx],
                              percent: Math.min(
                                100,
                                Math.max(0, Number(e.target.value) || 0)
                              ),
                            };
                            updateSkillLayer(idx, { metrics: nextMetrics });
                          }}
                          className={`${inputClass} !w-20 text-center`}
                        />
                        <button
                          type="button"
                          disabled={!editable}
                          onClick={() =>
                            updateSkillLayer(idx, {
                              metrics: layer.metrics.filter(
                                (_, i) => i !== mIdx
                              ),
                            })
                          }
                          className="cursor-pointer rounded border border-neutral-300 px-2.5 py-2 text-xs text-neutral-700 hover:border-black hover:text-black disabled:opacity-35"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ==================== 6. WORK COLLECTION ==================== */}
          {activeSection === "work" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-neutral-600">
                  Total {content.work.length} proyek.
                </p>
                <button
                  type="button"
                  disabled={!editable}
                  onClick={addWorkProject}
                  className="cursor-pointer rounded-md border border-black bg-black px-3.5 py-2 text-xs font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:border-neutral-300 disabled:bg-neutral-200 disabled:text-neutral-500"
                >
                  + Tambah Proyek
                </button>
              </div>

              {content.work.map((proj, idx) => (
                <article
                  key={proj.id}
                  className="rounded-lg border border-neutral-200 bg-white p-5"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2.5">
                    <span className="text-sm font-bold text-black">
                      #{idx + 1} · {proj.title || "Tanpa Judul"} ({proj.cardRank}{" "}
                      {proj.suitChar})
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={!editable || idx === 0}
                        onClick={() => moveWorkItem(idx, -1)}
                        className="cursor-pointer rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:border-black disabled:opacity-35"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={!editable || idx === content.work.length - 1}
                        onClick={() => moveWorkItem(idx, 1)}
                        className="cursor-pointer rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 hover:border-black disabled:opacity-35"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        disabled={!editable}
                        onClick={() => removeWorkItem(idx)}
                        className="cursor-pointer rounded border border-neutral-300 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:border-black hover:text-black disabled:opacity-35"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelClass}>Judul Proyek</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={proj.title}
                        onChange={(e) =>
                          updateWorkItem(idx, { title: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Kategori Filter</label>
                      <select
                        disabled={!editable}
                        value={proj.category}
                        onChange={(e) =>
                          updateWorkItem(idx, {
                            category: e.target.value as WorkProject["category"],
                          })
                        }
                        className={inputClass}
                      >
                        <option value="web">Web</option>
                        <option value="ai">AI</option>
                        <option value="mechatronics">Mekatronika</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Label Kategori</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={proj.categoryLabel}
                        onChange={(e) =>
                          updateWorkItem(idx, { categoryLabel: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Tahun</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={proj.year}
                        onChange={(e) =>
                          updateWorkItem(idx, { year: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className={labelClass}>Rank</label>
                        <input
                          type="text"
                          disabled={!editable}
                          value={proj.cardRank}
                          onChange={(e) =>
                            updateWorkItem(idx, { cardRank: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Suit</label>
                        <select
                          disabled={!editable}
                          value={proj.cardSuit}
                          onChange={(e) => {
                            const suit = e.target
                              .value as WorkProject["cardSuit"];
                            updateWorkItem(idx, {
                              cardSuit: suit,
                              suitChar: SUIT_CHAR_MAP[suit],
                            });
                          }}
                          className={inputClass}
                        >
                          <option value="spade">♠︎</option>
                          <option value="heart">♥︎</option>
                          <option value="diamond">♦︎</option>
                          <option value="club">♣︎</option>
                        </select>
                      </div>
                    </div>
                    <div className="sm:col-span-3">
                      <label className={labelClass}>
                        Gambar Proyek (Upload Lokal ke public/projects/ atau URL)
                      </label>
                      <div className="flex flex-col gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-3 sm:flex-row sm:items-center">
                        <div className="flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded border border-neutral-300 bg-white">
                          {proj.imageUrl ? (
                            <img
                              src={proj.imageUrl}
                              alt={proj.title}
                              className="size-full object-cover"
                            />
                          ) : (
                            <span className="px-2 text-center font-mono text-[10px] text-neutral-400">
                              Default SVG
                            </span>
                          )}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <input
                            type="text"
                            disabled={!editable}
                            placeholder="/projects/nama-gambar.png atau https://..."
                            value={proj.imageUrl ?? ""}
                            onChange={(e) =>
                              updateWorkItem(idx, {
                                imageUrl: e.target.value || undefined,
                              })
                            }
                            className={inputClass}
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <label
                              className={`inline-flex cursor-pointer items-center rounded-md border border-black bg-black px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800 ${
                                !editable || uploadingIdx === idx
                                  ? "pointer-events-none opacity-45"
                                  : ""
                              }`}
                            >
                              <span>
                                {uploadingIdx === idx
                                  ? "Mengunggah..."
                                  : "Pilih Gambar"}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                disabled={!editable || uploadingIdx === idx}
                                className="sr-only"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) handleUploadWorkImage(idx, f);
                                  e.target.value = "";
                                }}
                              />
                            </label>
                            {proj.imageUrl && (
                              <button
                                type="button"
                                disabled={!editable}
                                onClick={() =>
                                  updateWorkItem(idx, { imageUrl: undefined })
                                }
                                className="cursor-pointer rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-black hover:text-black disabled:opacity-40"
                              >
                                Hapus Gambar
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label className={labelClass}>Deskripsi</label>
                      <textarea
                        rows={2}
                        disabled={!editable}
                        value={proj.description}
                        onChange={(e) =>
                          updateWorkItem(idx, { description: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Tags (pisahkan koma)</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={proj.tags.join(", ")}
                        onChange={(e) =>
                          updateWorkItem(idx, {
                            tags: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>URL Repositori / Demo</label>
                      <input
                        type="url"
                        disabled={!editable}
                        value={proj.repoUrl ?? ""}
                        onChange={(e) =>
                          updateWorkItem(idx, { repoUrl: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Label Tautan</label>
                      <input
                        type="text"
                        disabled={!editable}
                        value={proj.repoLabel ?? ""}
                        onChange={(e) =>
                          updateWorkItem(idx, { repoLabel: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ==================== 7. CONTACT SECTION ==================== */}
          {activeSection === "contact" && (
            <div className="space-y-5">
              <section className="rounded-lg border border-neutral-200 bg-white p-5">
                <h3 className="mb-4 border-b border-neutral-200 pb-2.5 text-sm font-bold text-black uppercase">
                  Tautan Kontak &amp; Sosial Media
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Instagram Handle</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.instagramHandle}
                      onChange={(e) =>
                        updateContact({ instagramHandle: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Instagram URL</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.instagramUrl}
                      onChange={(e) =>
                        updateContact({ instagramUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>LinkedIn Nama / Label</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.linkedinLabel}
                      onChange={(e) =>
                        updateContact({ linkedinLabel: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>LinkedIn URL</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.linkedinUrl}
                      onChange={(e) =>
                        updateContact({ linkedinUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>GitHub Handle</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.githubHandle}
                      onChange={(e) =>
                        updateContact({ githubHandle: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GitHub URL</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.githubUrl}
                      onChange={(e) =>
                        updateContact({ githubUrl: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Alamat Email</label>
                    <input
                      type="email"
                      disabled={!editable}
                      value={content.contact.email}
                      onChange={(e) => updateContact({ email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              <section className="rounded-lg border border-neutral-200 bg-white p-5">
                <h3 className="mb-4 border-b border-neutral-200 pb-2.5 text-sm font-bold text-black uppercase">
                  Footer
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Nama di Footer</label>
                    <input
                      type="text"
                      disabled={!editable}
                      value={content.contact.footerName}
                      onChange={(e) =>
                        updateContact({ footerName: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Teks Disclaimer Footer</label>
                    <textarea
                      rows={2}
                      disabled={!editable}
                      value={content.contact.footerDisclaimer}
                      onChange={(e) =>
                        updateContact({ footerDisclaimer: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
