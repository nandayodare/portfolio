"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { EXPERIENCES, ORGANIZATIONS } from "../../data/portfolio";

export default function ExperienceSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [lightbox, setLightbox] = useState(null);
  const previousFocusRef = useRef(null);
  const closeBtnRef = useRef(null);

  const t = (item, key) => {
    const enKey = `${key}En`;
    return isEnglish ? (item[enKey] ?? item[key]) : item[key];
  };

  const openLightbox = (payload, triggerEl) => {
    if (triggerEl) previousFocusRef.current = triggerEl;
    setLightbox(payload);
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    closeBtnRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, closeLightbox]);

  return (
    <section
      id="experience"
      className="surface-sunlit scroll-mt-24 sm:scroll-mt-28 relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto space-y-20">
        {/* PART A: PROFESSIONAL & FREELANCE EXPERIENCE */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#29312A]/12">
            <div>
              <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
                {isEnglish ? "03 · Experience & Leadership" : "03 · Pengalaman & Organisasi"}
              </span>
              <h2 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl text-[#203B2F] leading-[1.02] tracking-tight mt-3">
                {isEnglish ? (
                  <>
                    Work <span className="italic text-[#85684D]">Experience</span>.
                  </>
                ) : (
                  <>
                    Pengalaman <span className="italic text-[#85684D]">Kerja</span>.
                  </>
                )}
              </h2>
            </div>

            <p className="max-w-md text-sm text-[#29312A]/78 leading-relaxed">
              {isEnglish
                ? "Paid, internship, mentoring, and freelance roles listed in reverse chronological order — clearly separated from campus organization activities below."
                : "Pengalaman profesional, magang, mentoring, dan freelance disusun secara kronologis terbalik — terpisah jelas dari kegiatan organisasi kampus di bawah."}
            </p>
          </div>

          <div className="divide-y divide-[#29312A]/12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-editorial text-[11px] text-[#85684D]">
                      {exp.id}
                    </span>
                    <span className="font-mono-editorial text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#203B2F] text-[#FAF8F1]">
                      {exp.type}
                    </span>
                  </div>

                  <p className="font-mono-editorial text-xs font-medium text-[#203B2F]">
                    {isEnglish ? exp.periodEn : exp.periodId}
                  </p>

                  <p className="font-mono-editorial text-[11px] uppercase tracking-[0.14em] text-[#29312A]/65">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#203B2F]">
                    {exp.role}
                  </h3>

                  <p className="text-sm sm:text-base leading-[1.78] text-[#29312A]/84 pl-4 border-l-2 border-[#A6B89A]">
                    {isEnglish ? exp.descEn : exp.descId}
                  </p>

                  <p className="font-mono-editorial text-[11px] text-[#687D57] pt-1">
                    {(isEnglish ? exp.highlightsEn : exp.highlightsId).join("  ·  ")}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* PART B: CAMPUS ORGANIZATIONS & EVENT LEADERSHIP (Editorial Ledger Style) */}
        <div id="organizations" className="scroll-mt-24 sm:scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#29312A]/12">
            <div>
              <span className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] text-[#85684D]">
                {isEnglish ? "Non-Paid Campus Involvement" : "Kegiatan Organisasi & Kepanitiaan Kampus"}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#203B2F] mt-2">
                {isEnglish ? "Organizations & Event Committees" : "Organisasi & Kepanitiaan"}
              </h3>
            </div>
          </div>

          <div className="divide-y divide-[#29312A]/12">
            {ORGANIZATIONS.map((org) => (
              <article key={org.id} className="py-10 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-editorial text-[11px] text-[#85684D]">
                        {org.id}
                      </span>
                      <span className="font-mono-editorial text-xs font-medium text-[#203B2F]">
                        {t(org, "period")}
                      </span>
                      <span className="font-mono-editorial text-[10px] uppercase tracking-[0.14em] text-[#687D57]">
                        · {isEnglish ? "Campus Organization" : "Organisasi Kampus"}
                      </span>
                    </div>

                    <h4 className="font-display text-2xl sm:text-3xl text-[#203B2F]">
                      {t(org, "role")}
                    </h4>

                    <p className="font-mono-editorial text-[11px] text-[#29312A]/68 leading-relaxed">
                      {t(org, "name")}
                    </p>

                    <p className="font-mono-editorial text-[11px] text-[#85684D] pt-1">
                      {org.tags.join("  ·  ")}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <p className="text-sm sm:text-[15px] leading-[1.78] text-[#29312A]/84 pl-4 border-l-2 border-[#85684D]/45">
                      {t(org, "description")}
                    </p>

                    <div className="space-y-2.5">
                      <span className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#687D57] block">
                        {isEnglish
                          ? `Documentation (${org.photos.length} photos — click to enlarge)`
                          : `Dokumentasi (${org.photos.length} foto — klik untuk perbesar)`}
                      </span>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                        {org.photos.map((photo, i) => (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={(e) =>
                              openLightbox(
                                {
                                  src: photo.src,
                                  original: photo.original,
                                  alt: `${t(org, "role")} — ${photo.caption}`,
                                  label: `${t(org, "role")} · 0${i + 1}`,
                                },
                                e.currentTarget
                              )
                            }
                            className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#29312A]/12 bg-[#FAF8F1]"
                            aria-label={`${isEnglish ? "View photo" : "Lihat foto"} ${photo.caption}`}
                          >
                            <Image
                              src={photo.src}
                              alt={`${t(org, "role")} — ${photo.caption}`}
                              fill
                              sizes="200px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.label}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="absolute inset-0 bg-[#15271F]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 max-w-4xl w-full rounded-3xl overflow-hidden bg-[#FAF8F1] text-[#29312A] border border-[#29312A]/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#29312A]/12">
                <span className="font-mono-editorial text-xs text-[#203B2F]">
                  {lightbox.label}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={lightbox.original}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-editorial text-[11px] text-[#85684D] hover:underline"
                  >
                    {isEnglish ? "Open Original ↗" : "Buka Foto Asli ↗"}
                  </a>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeLightbox}
                    aria-label={isEnglish ? "Close preview" : "Tutup pratinjau"}
                    className="w-8 h-8 rounded-full border border-[#29312A]/20 flex items-center justify-center text-xs hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="relative w-full aspect-[16/10] bg-[#15271F]">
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
