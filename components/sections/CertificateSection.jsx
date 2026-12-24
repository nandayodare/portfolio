"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { CERTIFICATES } from "../../data/portfolio";

export default function CertificateSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [previewCert]);

  return (
    <section
      id="certificates"
      className="theme-dark relative py-28 lg:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16" style={{ borderBottom: "1px solid var(--rule)" }}>
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
                07
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Certifications & Archive" : "Sertifikasi & Arsip"}
              </span>
            </div>

            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  Credentials <span className="italic">&amp; Proof</span>.
                </>
              ) : (
                <>
                  Sertifikat <span className="italic">&amp; Bukti</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {isEnglish
              ? "Seven documented certificates from academic committees, intensive bootcamps, student leadership, and internship completion."
              : "Tujuh sertifikat terdokumentasi dari kepanitiaan akademik, bootcamp intensif, organisasi kemahasiswaan, dan penyelesaian magang."}
          </p>
        </div>

        {/* 7 Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.04 }}
              className="group rounded-[24px] overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--rule)",
              }}
            >
              {/* Preview Frame */}
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="relative aspect-[16/11] w-full overflow-hidden text-left bg-[#1A0F0A]/45"
                aria-label={`${isEnglish ? "Preview certificate" : "Pratinjau sertifikat"}: ${cert.title}`}
              >
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3.5 right-3.5 font-mono-editorial text-[9px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#1A0F0A]/88 text-[#F0EAE1] border border-[#F0EAE1]/14">
                  {cert.date}
                </span>
              </button>

              {/* Details */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                <div>
                  <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] mb-2.5" style={{ color: "var(--ink-subtle)" }}>
                    {cert.issuer}
                  </p>
                  <h3 className="font-display text-2xl leading-snug tracking-tight mb-4" style={{ color: "var(--ink)" }}>
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-editorial text-[9px] px-2.5 py-0.5 rounded-full"
                        style={{
                          border: "1px solid var(--rule)",
                          color: "var(--ink-muted)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between gap-3" style={{ borderTop: "1px solid var(--rule)" }}>
                  <span className="font-mono-editorial text-[10px]" style={{ color: "var(--ink-subtle)" }}>
                    #{cert.id}
                  </span>

                  {cert.isExternal ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.18em] bg-[#F0EAE1] text-[#1A0F0A] hover:bg-[#400E0E] hover:text-[#F0EAE1] transition-colors whitespace-nowrap"
                    >
                      {isEnglish ? "Verify Certificate ↗" : "Verifikasi Sertifikat ↗"}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="px-4 py-2 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.18em] border border-[#F0EAE1]/28 text-[#F0EAE1] hover:bg-[#F0EAE1] hover:text-[#1A0F0A] transition-colors whitespace-nowrap"
                    >
                      {isEnglish ? "View Certificate" : "Lihat Sertifikat"}
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewCert(null)}
              className="absolute inset-0 bg-[#1A0F0A]/88 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-4xl rounded-[26px] overflow-hidden bg-[#1B2B27] text-[#F0EAE1] border border-[#F0EAE1]/18 shadow-[0_40px_100px_-20px_rgba(10,5,3,0.9)]"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#F0EAE1]/12">
                <div className="min-w-0">
                  <h4 className="font-display text-xl truncate">{previewCert.title}</h4>
                  <p className="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-[#F0EAE1]/58">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={previewCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-full font-mono-editorial text-[10px] uppercase tracking-[0.18em] bg-[#F0EAE1] text-[#1A0F0A] hover:bg-[#400E0E] hover:text-[#F0EAE1] transition-colors"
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
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label={isEnglish ? "Close certificate preview" : "Tutup pratinjau sertifikat"}
                    className="w-8 h-8 rounded-full border border-[#F0EAE1]/25 text-[#F0EAE1] flex items-center justify-center text-xs hover:bg-[#F0EAE1] hover:text-[#1A0F0A] transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="relative w-full aspect-[16/11] bg-[#1A0F0A]">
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
