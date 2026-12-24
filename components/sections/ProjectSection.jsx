"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { PROJECT_FILTERS, PROJECTS } from "../../data/portfolio";

export default function ProjectSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const previousFocusRef = useRef(null);
  const modalCloseBtnRef = useRef(null);

  const selectedProject = PROJECTS.find((p) => p.id === selectedId);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterTags.includes(activeFilter));

  const featuredList = filteredProjects.filter((p) => p.featured);
  const archiveList = filteredProjects.filter((p) => !p.featured);

  const t = (item, key) => {
    const enKey = `${key}En`;
    return isEnglish ? (item[enKey] ?? item[key]) : item[key];
  };

  const openProject = (id, triggerEl) => {
    if (triggerEl) previousFocusRef.current = triggerEl;
    setVideoPlaying(false);
    setSelectedId(id);
  };

  const closeProject = useCallback(() => {
    setVideoPlaying(false);
    setSelectedId(null);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    modalCloseBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeProject();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedId, closeProject]);

  useEffect(() => {
    const onOpenProject = (e) => {
      if (e?.detail?.id) {
        openProject(e.detail.id);
      }
    };
    window.addEventListener("open-project-case-study", onOpenProject);
    return () => window.removeEventListener("open-project-case-study", onOpenProject);
  }, []);

  return (
    <section
      id="projects"
      className="surface-sunlit surface-sage-aura scroll-mt-24 sm:scroll-mt-28 relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto relative z-10">
        {/* Compact Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-[#29312A]/12">
          <div>
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
              {isEnglish ? "01 · Selected Analytical Work" : "01 · Proyek & Studi Kasus Pilihan"}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-[#203B2F] leading-[1.06] tracking-tight mt-2">
              {isEnglish ? (
                <>
                  From raw records to <span className="italic text-[#85684D]">clear</span> decisions.
                </>
              ) : (
                <>
                  Dari data mentah menjadi <span className="italic text-[#85684D]">kejelasan</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#29312A]/78">
            {isEnglish
              ? "Prioritizing Data Analytics and Business Intelligence work, supported by UI/UX prototyping, web builds, and portal data verification."
              : "Mengutamakan karya Data Analytics dan Business Intelligence, didukung desain UI/UX, pengembangan web, dan verifikasi data operasional."}
          </p>
        </div>

        {/* Functional Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={isEnglish ? "Filter projects by category" : "Filter proyek berdasarkan kategori"}
          className="flex flex-wrap items-center gap-2 py-6"
        >
          {PROJECT_FILTERS.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-editorial tracking-wide transition-colors ${
                  active
                    ? "bg-[#203B2F] text-[#FAF8F1] font-medium"
                    : "bg-[#FAF8F1]/85 text-[#29312A]/80 border border-[#29312A]/14 hover:border-[#203B2F]/40"
                }`}
              >
                {isEnglish ? f.labelEn : f.labelId}
              </button>
            );
          })}
        </div>

        {/* 3 COMPACT FEATURED CASE STUDIES */}
        {featuredList.length > 0 && (
          <div className="space-y-7 mb-14">
            {featuredList.map((project, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[#FAF8F1] text-[#29312A] border border-[#29312A]/12 overflow-hidden shadow-[0_14px_38px_-22px_rgba(32,59,47,0.22)] grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Uncropped Dashboard / App Preview (42% on desktop) */}
                  <button
                    type="button"
                    onClick={(e) => openProject(project.id, e.currentTarget)}
                    className={`group lg:col-span-5 relative h-[210px] sm:h-[240px] lg:h-auto lg:min-h-[268px] w-full bg-[#EFECE1] p-3 flex items-center justify-center text-left border-b lg:border-b-0 ${
                      reverse ? "lg:order-2 lg:border-l" : "lg:border-r"
                    } border-[#29312A]/10`}
                    aria-label={`${isEnglish ? "View case study" : "Lihat studi kasus"}: ${t(project, "title")}`}
                  >
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#FAF8F1] border border-[#29312A]/10">
                      <Image
                        src={project.image}
                        alt={t(project, "title")}
                        fill
                        sizes="(max-width: 1024px) 92vw, 440px"
                        className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>

                  {/* Compact Editorial Text Content (58% on desktop) */}
                  <div className={`lg:col-span-7 p-5 lg:p-6 flex flex-col justify-between gap-3 ${reverse ? "lg:order-1" : ""}`}>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-editorial">
                        <span className="uppercase tracking-[0.14em] text-[#687D57]">
                          {isEnglish ? `Featured ${project.featuredRank}` : `Utama ${project.featuredRank}`} · {t(project, "category")}
                        </span>
                        <span className="text-[#85684D]">
                          {t(project, "date")}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[1.6rem] font-medium text-[#203B2F] leading-snug">
                        {t(project, "title")}
                      </h3>

                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#29312A]/82 line-clamp-2">
                        {t(project, "desc")}
                      </p>

                      {/* Key Finding & Contribution */}
                      <div className="rounded-xl bg-[#F3F0E6]/85 border border-[#29312A]/10 px-3 py-2 space-y-1">
                        <p className="text-xs leading-snug text-[#29312A] line-clamp-2">
                          <span className="font-semibold text-[#203B2F]">
                            {isEnglish ? "Key Finding: " : "Temuan Utama: "}
                          </span>
                          {isEnglish ? project.keyFindingEn : project.keyFindingId}
                        </p>
                        <p className="text-[11px] leading-snug text-[#29312A]/78 line-clamp-2">
                          <span className="font-semibold text-[#85684D]">
                            {isEnglish ? "Contribution: " : "Kontribusi: "}
                          </span>
                          {isEnglish ? project.contributionEn : project.contributionId}
                        </p>
                      </div>

                      <p className="font-mono-editorial text-[11px] text-[#687D57] truncate">
                        {project.tech.join("  ·  ")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2.5 border-t border-[#29312A]/10">
                      <button
                        type="button"
                        onClick={(e) => openProject(project.id, e.currentTarget)}
                        className="px-4 py-2 rounded-full bg-[#203B2F] text-[#FAF8F1] text-xs font-medium tracking-wide hover:bg-[#15271F] transition-colors"
                      >
                        {isEnglish ? "View Case Study →" : "Lihat Studi Kasus →"}
                      </button>

                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-mono-editorial text-xs text-[#203B2F]"
                        >
                          {isEnglish ? "Open Live Link ↗" : "Buka Tautan Live ↗"}
                        </a>
                      )}

                      {project.file && (
                        <a
                          href={project.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-mono-editorial text-xs text-[#85684D]"
                        >
                          {isEnglish ? "PDF Report ↗" : "Laporan PDF ↗"}
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* COMPACT ADDITIONAL VERIFIED PROJECTS ARCHIVE */}
        {archiveList.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
                {isEnglish ? "Additional Verified Projects" : "Arsip Proyek Tambahan"}
              </h3>
              <span className="font-mono-editorial text-[11px] text-[#29312A]/55">
                {archiveList.length} {isEnglish ? "items" : "karya"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {archiveList.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl bg-[#FAF8F1]/95 border border-[#29312A]/12 overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_14px_32px_-18px_rgba(32,59,47,0.22)]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={(e) => openProject(project.id, e.currentTarget)}
                      className="group relative h-[175px] sm:h-[190px] w-full bg-[#EFECE1] p-2.5 flex items-center justify-center text-left border-b border-[#29312A]/10"
                      aria-label={`${isEnglish ? "View case study" : "Lihat studi kasus"}: ${t(project, "title")}`}
                    >
                      <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#FAF8F1] border border-[#29312A]/8">
                        <Image
                          src={project.image}
                          alt={t(project, "title")}
                          fill
                          sizes="(max-width: 768px) 92vw, 480px"
                          className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    </button>

                    <div className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-editorial">
                        <span className="uppercase tracking-[0.14em] text-[#687D57]">
                          {t(project, "category")}
                        </span>
                        <span className="text-[#85684D]">
                          {project.video
                            ? `${t(project, "date")} · ${isEnglish ? "Video" : "Video"}`
                            : t(project, "date")}
                        </span>
                      </div>

                      <h4 className="font-display text-xl sm:text-[1.35rem] font-medium text-[#203B2F] leading-snug">
                        {t(project, "title")}
                      </h4>

                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#29312A]/78 line-clamp-2">
                        {t(project, "desc")}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3 border-t border-[#29312A]/10 flex items-center justify-between gap-3">
                    <span className="font-mono-editorial text-[10px] text-[#29312A]/60 truncate">
                      {project.tech.slice(0, 3).join(" · ")}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => openProject(project.id, e.currentTarget)}
                      className="editorial-link font-mono-editorial text-[11px] text-[#203B2F] font-medium shrink-0"
                    >
                      {isEnglish ? "Details →" : "Detail →"}
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CASE STUDY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProject}
              className="absolute inset-0 bg-[#15271F]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-5xl max-h-[88vh] rounded-[24px] overflow-hidden bg-[#FAF8F1] text-[#29312A] border border-[#29312A]/15 shadow-2xl flex flex-col"
            >
              {/* Sticky Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#29312A]/12 bg-[#FAF8F1] shrink-0">
                <div className="min-w-0 flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-editorial text-[11px] uppercase tracking-[0.18em] text-[#687D57] truncate">
                    {t(selectedProject, "category")}
                  </span>
                  <span className="text-[#29312A]/30">·</span>
                  <span className="font-mono-editorial text-[11px] text-[#85684D]">
                    {isEnglish ? selectedProject.statusEn : selectedProject.statusId}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-1.5 rounded-full font-mono-editorial text-[11px] bg-[#203B2F] text-[#FAF8F1] hover:bg-[#15271F] transition-colors"
                    >
                      {isEnglish ? "Open Link ↗" : "Buka Tautan ↗"}
                    </a>
                  )}
                  <button
                    ref={modalCloseBtnRef}
                    type="button"
                    onClick={closeProject}
                    aria-label={isEnglish ? "Close modal" : "Tutup jendela"}
                    className="w-9 h-9 rounded-full border border-[#29312A]/20 flex items-center justify-center text-sm hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto flex-1">
                <div className="w-full bg-[#EFECE1] p-4 sm:p-6 border-b border-[#29312A]/10">
                  {selectedProject.video ? (
                    videoPlaying ? (
                      <div className="w-full aspect-video max-h-[48vh] rounded-2xl overflow-hidden bg-[#15271F] mx-auto">
                        <video
                          key={selectedProject.video}
                          src={selectedProject.video}
                          poster={selectedProject.videoPoster || selectedProject.image}
                          className="w-full h-full object-contain"
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setVideoPlaying(true)}
                        className="group relative w-full aspect-video max-h-[46vh] rounded-2xl overflow-hidden block mx-auto bg-[#FAF8F1] border border-[#29312A]/10"
                        aria-label={isEnglish ? "Play project demo video" : "Putar video demo proyek"}
                      >
                        <Image
                          src={selectedProject.videoPoster || selectedProject.image}
                          alt={t(selectedProject, "title")}
                          fill
                          sizes="(max-width: 1024px) 100vw, 900px"
                          className="object-contain p-2"
                        />
                        <div className="absolute inset-0 bg-[#15271F]/35 flex flex-col items-center justify-center gap-3 group-hover:bg-[#15271F]/25 transition-colors">
                          <span className="w-16 h-16 rounded-full bg-[#FAF8F1] text-[#203B2F] flex items-center justify-center text-lg pl-1 shadow-xl">
                            ▶
                          </span>
                          <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#FAF8F1] bg-[#15271F]/70 px-3 py-1 rounded-full">
                            {isEnglish ? "Play Walkthrough Video" : "Putar Video Demo"}
                          </span>
                        </div>
                      </button>
                    )
                  ) : (
                    <div className="relative w-full aspect-[16/9] max-h-[46vh] rounded-2xl overflow-hidden bg-[#FAF8F1] border border-[#29312A]/10">
                      <Image
                        src={selectedProject.image}
                        alt={t(selectedProject, "title")}
                        fill
                        sizes="(max-width: 1024px) 100vw, 900px"
                        className="object-contain p-2"
                      />
                    </div>
                  )}

                  {selectedProject.secondaryImage && (
                    <div className="mt-3 flex items-center justify-end">
                      <a
                        href={selectedProject.secondaryImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-editorial text-[11px] text-[#203B2F] hover:underline"
                      >
                        {isEnglish ? "View Complementary Visual ↗" : "Lihat Visual Tambahan ↗"}
                      </a>
                    </div>
                  )}
                </div>

                {/* Narrative & Analytical Breakdown */}
                <div className="p-6 sm:p-10 space-y-8">
                  <div>
                    <p className="font-mono-editorial text-xs text-[#85684D] mb-2">
                      {t(selectedProject, "date")} · #{selectedProject.id}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="font-display text-3xl sm:text-4xl text-[#203B2F] leading-tight"
                    >
                      {t(selectedProject, "title")}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {selectedProject.tech.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-editorial text-[11px] px-3 py-1 rounded-full bg-[#F3F0E6] border border-[#29312A]/12 text-[#203B2F]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.workflow && (
                    <div className="rounded-2xl bg-[#F3F0E6] border border-[#29312A]/12 p-5">
                      <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#687D57] mb-3">
                        {isEnglish ? "Workflow" : "Alur Pengerjaan"}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#203B2F]">
                        {selectedProject.workflow.map((step, i) => (
                          <React.Fragment key={step}>
                            <span className="px-3 py-1 rounded-full bg-[#FAF8F1] border border-[#29312A]/12">
                              {step}
                            </span>
                            {i < selectedProject.workflow.length - 1 && (
                              <span className="text-[#85684D]" aria-hidden="true">
                                →
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedProject.file && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#F3F0E6] border border-[#29312A]/12">
                        <span className="font-mono-editorial text-xs text-[#29312A]">
                          {isEnglish ? "Attached Bootcamp Portfolio Report (PDF)" : "Laporan Portofolio Bootcamp Terlampir (PDF)"}
                        </span>
                        <a
                          href={selectedProject.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-editorial text-xs text-[#203B2F] font-medium hover:underline"
                        >
                          {isEnglish ? "Open Full PDF ↗" : "Buka PDF Penuh ↗"}
                        </a>
                      </div>
                      <div className="w-full h-[44vh] rounded-2xl overflow-hidden border border-[#29312A]/15 bg-white">
                        <iframe
                          src={`${selectedProject.file}#toolbar=0&navpanes=0&view=FitH`}
                          className="w-full h-full"
                          title={t(selectedProject, "title")}
                        />
                      </div>
                    </div>
                  )}

                  {selectedProject.evidencePointsId && (
                    <div className="rounded-2xl border border-[#687D57]/30 bg-[#A6B89A]/12 p-5 sm:p-6 space-y-2.5">
                      <h4 className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] text-[#203B2F]">
                        {isEnglish ? "Verified Project Evidence & Scope" : "Bukti & Ruang Lingkup Terverifikasi"}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#29312A]/85 list-disc pl-5">
                        {(isEnglish
                          ? selectedProject.evidencePointsEn
                          : selectedProject.evidencePointsId
                        ).map((pt, i) => (
                          <li key={i} className="leading-relaxed">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-6 rounded-2xl bg-[#F3F0E6] border border-[#29312A]/12 space-y-2">
                      <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#85684D]">
                        {isEnglish ? "The Challenge" : "Tantangan"}
                      </h4>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#29312A]/85">
                        {t(selectedProject, "challenge")}
                      </p>
                    </div>
                    <div className="p-6 rounded-2xl bg-[#203B2F] text-[#FAF8F1] space-y-2">
                      <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#BBCB98]">
                        {isEnglish ? "Approach & Solution" : "Pendekatan & Solusi"}
                      </h4>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#FAF8F1]/90">
                        {t(selectedProject, "solution")}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#687D57]">
                      {isEnglish ? "Key Takeaways" : "Poin Hasil Utama"}
                    </h4>
                    <div className="divide-y divide-[#29312A]/12 border-y border-[#29312A]/12">
                      {(isEnglish
                        ? selectedProject.achievementsEn ?? selectedProject.achievements
                        : selectedProject.achievements
                      ).map((item, idx) => (
                        <div key={idx} className="py-4 flex gap-4 items-baseline">
                          <span className="font-mono-editorial text-xs text-[#85684D] shrink-0">
                            0{idx + 1}
                          </span>
                          <p className="text-sm sm:text-[15px] text-[#29312A]/85 leading-relaxed">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#687D57] mb-2">
                      {isEnglish ? "Summary" : "Ringkasan"}
                    </h4>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#29312A]/80 pl-4 border-l-2 border-[#687D57]">
                      {t(selectedProject, "fullDesc") || t(selectedProject, "desc")}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
