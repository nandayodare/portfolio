"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { CERTIFICATES } from "../../data/portfolio";

export default function CertificateSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [previewCert, setPreviewCert] = useState(null);
  const previousFocusRef = useRef(null);
  const closeBtnRef = useRef(null);

  const openCert = (cert, triggerEl) => {
    if (triggerEl) previousFocusRef.current = triggerEl;
    setPreviewCert(cert);
  };

  const closeCert = useCallback(() => {
    setPreviewCert(null);
    requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!previewCert) return;
    closeBtnRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeCert();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [previewCert, closeCert]);

  return (
    <section
      id="certificates"
      className="surface-sunlit scroll-mt-24 sm:scroll-mt-28 relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto">
        {/* Header — calm and secondary to project evidence */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#29312A]/12">
          <div>
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
              {isEnglish ? "05 · Learning Records & Credentials" : "05 · Sertifikat & Rekam Belajar"}
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl text-[#203B2F] mt-2">
              {isEnglish ? "Certificates Archive" : "Arsip Sertifikat"}
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm text-[#29312A]/75 leading-relaxed">
            {isEnglish
              ? "Verified certificates from intensive bootcamps, internship completion, and university committee leadership."
              : "Sertifikat terverifikasi dari bootcamp intensif, penyelesaian magang, dan kepanitiaan kampus."}
          </p>
        </div>

        {/* 7 Clean Certificate Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-2xl bg-[#FAF8F1] border border-[#29312A]/12 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-16px_rgba(32,59,47,0.2)]"
            >
              <div>
                <button
                  type="button"
                  onClick={(e) => openCert(cert, e.currentTarget)}
                  className="relative aspect-[16/10] w-full overflow-hidden text-left bg-[#EFECE1] p-2"
                  aria-label={`${isEnglish ? "Preview certificate" : "Pratinjau sertifikat"}: ${cert.title}`}
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 340px"
                    className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono-editorial text-[10px]">
                    <span className="uppercase tracking-[0.14em] text-[#687D57] truncate">
                      {cert.issuer}
                    </span>
                    <span className="text-[#85684D] shrink-0">
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-[#203B2F] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="font-mono-editorial text-[11px] text-[#29312A]/62 pt-1">
                    {cert.tags.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#29312A]/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => openCert(cert, e.currentTarget)}
                  className="font-mono-editorial text-[11px] text-[#85684D] hover:underline"
                >
                  {isEnglish ? "Enlarge" : "Perbesar"}
                </button>

                {cert.isExternal ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.14em] bg-[#203B2F] text-[#FAF8F1] hover:bg-[#15271F] transition-colors"
                  >
                    {isEnglish ? "Verify Certificate ↗" : "Verifikasi ↗"}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => openCert(cert, e.currentTarget)}
                    className="px-3.5 py-1.5 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.14em] border border-[#203B2F]/30 text-[#203B2F] hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                  >
                    {isEnglish ? "View Certificate" : "Lihat Sertifikat"}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {previewCert && (
          <div
            className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCert}
              className="absolute inset-0 bg-[#15271F]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-4xl rounded-3xl overflow-hidden bg-[#FAF8F1] text-[#29312A] border border-[#29312A]/15 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#29312A]/12">
                <div className="min-w-0">
                  <h4 className="font-display text-xl text-[#203B2F] truncate">
                    {previewCert.title}
                  </h4>
                  <p className="font-mono-editorial text-[11px] text-[#29312A]/62">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={previewCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-full font-mono-editorial text-[11px] bg-[#203B2F] text-[#FAF8F1] hover:bg-[#15271F] transition-colors"
                  >
                    {previewCert.isExternal
                      ? isEnglish
                        ? "Verify ↗"
                        : "Verifikasi ↗"
                      : isEnglish
                      ? "Open Full File ↗"
                      : "Buka File ↗"}
                  </a>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeCert}
                    aria-label={isEnglish ? "Close preview" : "Tutup pratinjau"}
                    className="w-8 h-8 rounded-full border border-[#29312A]/20 flex items-center justify-center text-xs hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-[16/11] bg-[#15271F]">
                <Image
                  src={previewCert.image}
                  alt={previewCert.title}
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
