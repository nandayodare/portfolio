"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { PROJECTS } from "../../data/portfolio";

export default function ProjectSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [selectedId, setSelectedId] = useState(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const selectedProject = PROJECTS.find((p) => p.id === selectedId);
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const archiveProjects = PROJECTS.filter((p) => !p.featured);

  const t = (item, key) => {
    const enKey = `${key}En`;
    return isEnglish ? (item[enKey] ?? item[key]) : item[key];
  };

  const openProject = (id) => {
    setVideoPlaying(false);
    setSelectedId(id);
  };

  const closeProject = () => {
    setVideoPlaying(false);
    setSelectedId(null);
  };

  useEffect(() => {
    if (!selectedId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        setVideoPlaying(false);
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedId]);

  return (
    <section
      id="projects"
      className="theme-dark relative py-28 lg:py-40 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16" style={{ borderBottom: "1px solid var(--rule)" }}>
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
                04
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Selected Projects" : "Proyek Pilihan"}
              </span>
            </div>
            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  Selected <span className="italic">Works</span>.
                </>
              ) : (
                <>
                  Karya <span className="italic">Pilihan</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {isEnglish
              ? "Seven documented projects across financial analytics, sales dashboards, SaaS web analytics, and operational tooling — led by three signature case studies."
              : "Tujuh proyek terdokumentasi di bidang analitik keuangan, dashboard penjualan, web analytics SaaS, dan sistem operasional — dipimpin tiga studi kasus utama."}
          </p>
        </div>

        {/* 3 FEATURED EDITORIAL SPREADS */}
        <div className="space-y-16 lg:space-y-24 mb-24">
          {featuredProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 lg:pb-20"
                style={{ borderBottom: "1px solid var(--rule)" }}
              >
                {/* Visual Frame */}
                <button
                  type="button"
                  onClick={() => openProject(project.id)}
                  className={`group lg:col-span-7 relative aspect-[16/10] w-full rounded-[24px] overflow-hidden text-left bg-[#1A0F0A]/45 shadow-[0_26px_60px_-24px_rgba(26,15,10,0.75)] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                  style={{ border: "1px solid var(--rule)" }}
                  aria-label={`${isEnglish ? "Open case study" : "Buka studi kasus"}: ${t(project, "title")}`}
                >
                  <Image
                    src={project.image}
                    alt={t(project, "title")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="font-mono-editorial text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#1A0F0A]/86 text-[#F0EAE1] backdrop-blur-md border border-[#F0EAE1]/15">
                      {isEnglish ? `Featured ${project.featuredRank}` : `Utama ${project.featuredRank}`}
                    </span>
                    <span className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#223631]/90 text-[#F0EAE1] backdrop-blur-md border border-[#F0EAE1]/15">
                      {t(project, "date")}
                    </span>
                  </div>
                </button>

                {/* Editorial Details */}
                <div className={`lg:col-span-5 flex flex-col gap-5 ${reverse ? "lg:order-1" : ""}`}>
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.26em]" style={{ color: "var(--ink-subtle)" }}>
                    {t(project, "category")}
                  </span>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.02] tracking-tight" style={{ color: "var(--ink)" }}>
                    {t(project, "title")}
                  </h3>

                  {project.metricHighlightId && (
                    <span
                      className="w-fit font-mono-editorial text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-[#F0EAE1]/18"
                      style={{
                        backgroundColor: project.toneColor,
                        color: "#F0EAE1",
                      }}
                    >
                      {isEnglish ? project.metricHighlightEn : project.metricHighlightId}
                    </span>
                  )}

                  <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                    {t(project, "desc")}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-editorial text-[10px] px-2.5 py-1 rounded-full"
                        style={{ border: "1px solid var(--rule)", color: "var(--ink-muted)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-4">
                    <button
                      type="button"
                      onClick={() => openProject(project.id)}
                      className="px-6 py-3 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.22em] transition-transform duration-300 hover:-translate-y-0.5"
                      style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
                    >
                      {isEnglish ? "Read Case Study" : "Baca Studi Kasus"}
                    </button>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono-editorial text-[10px] uppercase tracking-[0.22em]"
                        style={{ color: "var(--ink)" }}
                      >
                        {isEnglish ? "Live Project" : "Lihat Live"} ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ARCHIVE GRID (Remaining 4 Projects) */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-mono-editorial text-[11px] uppercase tracking-[0.3em]" style={{ color: "var(--ink-muted)" }}>
              {isEnglish ? "Project Archive · 04 Additional Works" : "Arsip Proyek · 04 Karya Lainnya"}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {archiveProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.05 }}
                className="group rounded-[24px] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--rule)",
                }}
              >
                <button
                  type="button"
                  onClick={() => openProject(project.id)}
                  className="relative aspect-[16/10] w-full overflow-hidden text-left bg-[#1A0F0A]/45"
                  aria-label={`${isEnglish ? "Open project" : "Buka proyek"}: ${t(project, "title")}`}
                >
                  <Image
                    src={project.image}
                    alt={t(project, "title")}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover grayscale-[22%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                    {project.video && (
                      <span className="font-mono-editorial text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#400E0E]/92 text-[#F0EAE1] border border-[#F0EAE1]/12">
                        Video
                      </span>
                    )}
                    <span className="font-mono-editorial text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#1A0F0A]/86 text-[#F0EAE1] border border-[#F0EAE1]/12">
                      {t(project, "date")}
                    </span>
                  </div>
                </button>

                <div className="p-7 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <p className="font-mono-editorial text-[10px] uppercase tracking-[0.22em] mb-2.5" style={{ color: "var(--ink-subtle)" }}>
                      {t(project, "category")}
                    </p>
                    <h4 className="font-display text-2xl sm:text-3xl leading-tight tracking-tight mb-3" style={{ color: "var(--ink)" }}>
                      {t(project, "title")}
                    </h4>
                    <p className="text-sm font-light leading-relaxed line-clamp-2" style={{ color: "var(--ink-muted)" }}>
                      {t(project, "desc")}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid var(--rule)" }}>
                    <span className="font-mono-editorial text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--ink-subtle)" }}>
                      #{project.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => openProject(project.id)}
                      className="editorial-link font-mono-editorial text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: "var(--ink)" }}
                    >
                      {isEnglish ? "Explore Details" : "Lihat Detail"} →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* PROJECT CASE STUDY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProject}
              className="absolute inset-0 bg-[#1A0F0A]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-5xl max-h-[90vh] rounded-[28px] overflow-hidden bg-[#1B2B27] text-[#F0EAE1] border border-[#F0EAE1]/16 shadow-[0_40px_100px_-20px_rgba(10,5,3,0.9)] flex flex-col"
            >
              {/* Sticky Top Bar */}
              <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-[#F0EAE1]/12 bg-[#1B2B27] shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.24em] text-[#F0EAE1]/60 truncate">
                    {t(selectedProject, "category")}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.2em] bg-[#400E0E] text-[#F0EAE1] border border-[#F0EAE1]/16 hover:bg-[#F0EAE1] hover:text-[#1A0F0A] transition-colors"
                    >
                      {isEnglish ? "Live Project ↗" : "Lihat Live ↗"}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeProject}
                    aria-label={isEnglish ? "Close modal" : "Tutup jendela"}
                    className="w-9 h-9 rounded-full border border-[#F0EAE1]/22 text-[#F0EAE1] flex items-center justify-center text-sm hover:bg-[#F0EAE1] hover:text-[#1A0F0A] transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto flex-1">
                {/* Media Showcase */}
                <div className="w-full bg-[#1A0F0A] p-4 sm:p-6">
                  {selectedProject.file ? (
                    <div className="w-full h-[46vh] sm:h-[52vh] rounded-2xl overflow-hidden bg-[#F0EAE1]">
                      <iframe
                        src={`${selectedProject.file}#toolbar=0&navpanes=0&view=FitH`}
                        className="w-full h-full"
                        title={t(selectedProject, "title")}
                      />
                    </div>
                  ) : selectedProject.video ? (
                    videoPlaying ? (
                      <div className="w-full aspect-video max-h-[52vh] rounded-2xl overflow-hidden bg-[#1A0F0A] mx-auto">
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
                        className="group relative w-full aspect-video max-h-[52vh] rounded-2xl overflow-hidden block mx-auto"
                        aria-label={isEnglish ? "Play project demo video" : "Putar video demo proyek"}
                      >
                        <Image
                          src={selectedProject.videoPoster || selectedProject.image}
                          alt={t(selectedProject, "title")}
                          fill
                          sizes="(max-width: 1024px) 100vw, 900px"
                          className="object-contain bg-[#1A0F0A]"
                        />
                        <div className="absolute inset-0 bg-[#1A0F0A]/45 flex flex-col items-center justify-center gap-3 transition-colors group-hover:bg-[#1A0F0A]/30">
                          <span className="w-16 h-16 rounded-full bg-[#F0EAE1] text-[#1A0F0A] flex items-center justify-center text-lg pl-1 shadow-xl transition-transform group-hover:scale-105">
                            ▶
                          </span>
                          <span className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] text-[#F0EAE1]">
                            {isEnglish ? "Play Demo Video" : "Putar Video Demo"}
                          </span>
                        </div>
                      </button>
                    )
                  ) : (
                    <div className="relative w-full aspect-[16/9] max-h-[48vh] rounded-2xl overflow-hidden">
                      <Image
                        src={selectedProject.image}
                        alt={t(selectedProject, "title")}
                        fill
                        sizes="(max-width: 1024px) 100vw, 900px"
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Narrative Content */}
                <div className="p-6 sm:p-10 md:p-12 space-y-10">
                  <div>
                    <p className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] text-[#F0EAE1]/55 mb-3">
                      {t(selectedProject, "date")} · #{selectedProject.id}
                    </p>
                    <h3
                      id="project-modal-title"
                      className="font-display text-4xl sm:text-5xl leading-[0.98] tracking-tight text-[#F0EAE1]"
                    >
                      {t(selectedProject, "title")}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {selectedProject.tech.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-editorial text-[10px] px-3 py-1 rounded-full border border-[#F0EAE1]/16 text-[#F0EAE1]/76"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* PDF Quick Download / Open Link when available */}
                  {selectedProject.file && (
                    <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-[#F0EAE1]/14 bg-[#1A0F0A]/35">
                      <span className="font-mono-editorial text-[11px] text-[#F0EAE1]/78">
                        {isEnglish ? "Original PDF Report Attached" : "Laporan PDF Asli Terlampir"}
                      </span>
                      <a
                        href={selectedProject.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono-editorial text-[10px] uppercase tracking-[0.22em] text-[#F0EAE1]"
                      >
                        {isEnglish ? "Open PDF" : "Buka PDF"} ↗
                      </a>
                    </div>
                  )}

                  {/* Challenge & Solution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-7 rounded-2xl bg-[#400E0E]/68 border border-[#F0EAE1]/12 text-[#F0EAE1] space-y-3">
                      <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.28em] text-[#F0EAE1]/65">
                        {isEnglish ? "The Challenge" : "Tantangan"}
                      </h4>
                      <p className="text-sm sm:text-base font-light leading-relaxed text-[#F0EAE1]/88">
                        {t(selectedProject, "challenge")}
                      </p>
                    </div>
                    <div className="p-7 rounded-2xl bg-[#1A0F0A]/52 border border-[#F0EAE1]/12 text-[#F0EAE1] space-y-3">
                      <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.28em] text-[#F0EAE1]/65">
                        {isEnglish ? "The Solution" : "Solusi"}
                      </h4>
                      <p className="text-sm sm:text-base font-light leading-relaxed text-[#F0EAE1]/88">
                        {t(selectedProject, "solution")}
                      </p>
                    </div>
                  </div>

                  {/* Key Achievements */}
                  <div className="space-y-4">
                    <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.28em] text-[#F0EAE1]/55">
                      {isEnglish ? "Key Achievements" : "Pencapaian Utama"}
                    </h4>
                    <div className="divide-y divide-[#F0EAE1]/12 border-t border-b border-[#F0EAE1]/12">
                      {(isEnglish
                        ? selectedProject.achievementsEn ?? selectedProject.achievements
                        : selectedProject.achievements
                      ).map((item, idx) => (
                        <div key={idx} className="py-5 flex gap-5 items-baseline">
                          <span className="font-mono-editorial text-xs text-[#F0EAE1]/60 shrink-0">
                            0{idx + 1}
                          </span>
                          <p className="text-sm sm:text-base text-[#F0EAE1]/84 leading-relaxed">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Full Summary */}
                  <div className="pt-2">
                    <h4 className="font-mono-editorial text-[10px] uppercase tracking-[0.28em] text-[#F0EAE1]/55 mb-3">
                      {isEnglish ? "Project Summary" : "Ringkasan Proyek"}
                    </h4>
                    <p className="text-sm sm:text-base leading-relaxed text-[#F0EAE1]/76 pl-5 border-l border-[#F0EAE1]/28">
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
