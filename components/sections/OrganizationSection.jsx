"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { ORGANIZATIONS } from "../../data/portfolio";

export default function OrganizationSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [lightbox, setLightbox] = useState(null);

  const t = (item, key) => {
    const enKey = `${key}En`;
    return isEnglish ? (item[enKey] ?? item[key]) : item[key];
  };

  useEffect(() => {
    if (!lightbox) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return (
    <section
      id="organizations"
      className="theme-dark relative py-28 lg:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16" style={{ borderBottom: "1px solid var(--rule)" }}>
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
                06
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Affiliations & Leadership" : "Organisasi & Kepemimpinan"}
              </span>
            </div>

            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  Organizations <span className="italic">&amp; Archives</span>.
                </>
              ) : (
                <>
                  Organisasi <span className="italic">&amp; Arsip</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {isEnglish
              ? "Student organizations and event committees shaping coordination, documentation, and teamwork."
              : "Organisasi kemahasiswaan dan kepanitiaan acara yang membentuk koordinasi, dokumentasi, dan kerja tim."}
          </p>
        </div>

        {/* Organization Cards */}
        <div className="space-y-14">
          {ORGANIZATIONS.map((org, idx) => (
            <motion.article
              key={org.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.05 }}
              className="rounded-[28px] p-7 sm:p-10 lg:p-12 space-y-10"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--rule)",
              }}
            >
              {/* Info Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-editorial text-[10px] tracking-[0.26em]" style={{ color: "var(--ink-subtle)" }}>
                      {org.id}
                    </span>
                    <span
                      className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full"
                      style={{
                        border: "1px solid var(--rule-strong)",
                        color: "var(--ink)",
                      }}
                    >
                      {t(org, "period")}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl leading-[1.05] tracking-tight" style={{ color: "var(--ink)" }}>
                    {t(org, "role")}
                  </h3>

                  <p className="font-mono-editorial text-[11px] uppercase tracking-[0.18em] leading-relaxed" style={{ color: "var(--ink-subtle)" }}>
                    {t(org, "name")}
                  </p>

                  {org.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {org.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-editorial text-[10px] px-2.5 py-1 rounded-full"
                          style={{
                            border: "1px solid var(--rule)",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <p
                    className="text-sm sm:text-base font-light leading-[1.85] pl-6"
                    style={{
                      color: "var(--ink-muted)",
                      borderLeft: "1px solid var(--rule-strong)",
                    }}
                  >
                    {t(org, "description")}
                  </p>
                </div>
              </div>

              {/* Photo Strip */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.28em]" style={{ color: "var(--ink-subtle)" }}>
                    {isEnglish ? "Photo Documentation" : "Dokumentasi Foto"} · {org.photos.length}
                  </span>
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.22em]" style={{ color: "var(--ink-subtle)" }}>
                    {isEnglish ? "Click to Enlarge · Scroll →" : "Klik untuk Perbesar · Geser →"}
                  </span>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar snap-x">
                  {org.photos.map((photo, i) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: photo.src,
                          original: photo.original,
                          alt: `${t(org, "role")} — ${photo.caption}`,
                          label: `${t(org, "role")} · 0${i + 1}`,
                        })
                      }
                      className="group relative min-w-[240px] sm:min-w-[280px] aspect-[16/10] rounded-2xl overflow-hidden snap-start shrink-0 border border-[#F0EAE1]/14 bg-[#120A07]"
                      aria-label={`${isEnglish ? "Open photo" : "Buka foto"} ${photo.caption}`}
                    >
                      <Image
                        src={photo.src}
                        alt={`${t(org, "role")} — ${photo.caption}`}
                        fill
                        sizes="280px"
                        className="object-cover grayscale-[45%] opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Archival Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.label}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
              className="absolute inset-0 bg-[#1A0F0A]/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 max-w-4xl w-full rounded-[24px] overflow-hidden border border-[#F0EAE1]/20 bg-[#1A0F0A]"
            >
              <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#F0EAE1]/12 text-[#F0EAE1]">
                <span className="font-mono-editorial text-[10px] uppercase tracking-[0.24em] text-[#F0EAE1]/70">
                  {lightbox.label}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={lightbox.original}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#F0EAE1]/70 hover:text-[#F0EAE1]"
                  >
                    {isEnglish ? "Original ↗" : "Asli ↗"}
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label={isEnglish ? "Close preview" : "Tutup pratinjau"}
                    className="w-8 h-8 rounded-full border border-[#F0EAE1]/25 flex items-center justify-center text-xs hover:bg-[#F0EAE1] hover:text-[#1A0F0A] transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="relative w-full aspect-[16/10] bg-[#1A0F0A]">
                <Image
                  src={lightbox.src}
                  alt={lightbox.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
