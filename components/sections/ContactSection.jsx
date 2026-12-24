"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";

export default function ContactSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [copied, setCopied] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="theme-dark relative pt-28 lg:pt-40 pb-16 px-6 lg:px-10 overflow-hidden"
    >
      {/* Restrained Red Inferno horizon wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 22% 85%, rgba(64, 14, 14, 0.36) 0%, transparent 72%), radial-gradient(50% 40% at 82% 22%, rgba(26, 15, 10, 0.42) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
            08
          </span>
          <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
          <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
            {isEnglish ? "Correspondence" : "Kontak"}
          </span>
        </div>

        {/* Main Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end pb-20" style={{ borderBottom: "1px solid var(--rule)" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-8 space-y-6"
          >
            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-8xl leading-[0.9] tracking-[-0.03em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  Let&apos;s turn raw data into <span className="italic">clear</span> stories.
                </>
              ) : (
                <>
                  Mari ubah data mentah menjadi cerita yang <span className="italic">jernih</span>.
                </>
              )}
            </h2>

            <p className="max-w-xl text-base sm:text-lg font-light leading-relaxed" style={{ color: "var(--ink-muted)" }}>
              {isEnglish
                ? "Open to discussions on Data Analytics, Business Intelligence, dashboard projects, internships, and collaborative research."
                : "Terbuka untuk diskusi seputar Data Analytics, Business Intelligence, proyek dashboard, magang, dan kolaborasi."}
            </p>
          </motion.div>

          {/* Primary Contact CTAs (replacing missing CV button honestly) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="w-full text-center px-7 py-4 rounded-full font-mono-editorial text-[11px] uppercase tracking-[0.22em] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              {isEnglish ? "Email Firnanda →" : "Kirim Email →"}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full px-7 py-4 rounded-full font-mono-editorial text-[11px] uppercase tracking-[0.22em] transition-colors duration-200 hover:bg-[#F0EAE1]/10"
              style={{
                border: "1px solid var(--rule-strong)",
                color: "var(--ink)",
              }}
            >
              {copied
                ? isEnglish
                  ? "Email Copied ✓"
                  : "Email Disalin ✓"
                : isEnglish
                ? "Copy Email Address"
                : "Salin Alamat Email"}
            </button>
          </motion.div>
        </div>

        {/* Direct Channels Ledger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-14" style={{ borderBottom: "1px solid var(--rule)" }}>
          <div>
            <p className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] mb-2" style={{ color: "var(--ink-subtle)" }}>
              Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link text-sm sm:text-base break-all"
              style={{ color: "var(--ink)" }}
            >
              {PROFILE.email}
            </a>
          </div>

          <div>
            <p className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] mb-2" style={{ color: "var(--ink-subtle)" }}>
              {isEnglish ? "Phone" : "Telepon"}
            </p>
            <a
              href={PROFILE.phoneHref}
              className="editorial-link text-sm sm:text-base"
              style={{ color: "var(--ink)" }}
            >
              {PROFILE.phone}
            </a>
          </div>

          <div>
            <p className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] mb-2" style={{ color: "var(--ink-subtle)" }}>
              WhatsApp
            </p>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm sm:text-base"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? "Start a Chat ↗" : "Mulai Pesan ↗"}
            </a>
          </div>

          <div>
            <p className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] mb-2" style={{ color: "var(--ink-subtle)" }}>
              LinkedIn
            </p>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-sm sm:text-base"
              style={{ color: "var(--ink)" }}
            >
              in/firnandaamalia ↗
            </a>
          </div>
        </div>

        {/* Footer & Subtle Monochrome Archival Colophon (Tomie Easter egg) */}
        <footer className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative">
          <p className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--ink-subtle)" }}>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="relative flex items-center gap-4">
            <a
              href="#home"
              className="editorial-link font-mono-editorial text-[10px] uppercase tracking-[0.24em]"
              style={{ color: "var(--ink-muted)" }}
            >
              {isEnglish ? "Back to Top ↑" : "Ke Atas ↑"}
            </a>

            {/* Subtle monochrome editorial Easter egg trigger */}
            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              className="font-display italic text-xs tracking-wider opacity-45 hover:opacity-100 transition-opacity px-1.5"
              style={{ color: "var(--ink)" }}
              aria-expanded={noteOpen}
              aria-label="Editorial colophon note"
              title="Colophon"
            >
              · t.
            </button>

            <AnimatePresence>
              {noteOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.25 }}
                  className="absolute right-0 bottom-9 w-64 sm:w-72 rounded-2xl p-4 bg-[#1A0F0A] text-[#F0EAE1] border border-[#F0EAE1]/20 shadow-2xl z-30"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="font-mono-editorial text-[9px] uppercase tracking-[0.28em] text-[#F0EAE1]/55">
                      Archival Note · Monochrome
                    </span>
                    <button
                      type="button"
                      onClick={() => setNoteOpen(false)}
                      aria-label="Close colophon note"
                      className="text-[10px] text-[#F0EAE1]/60 hover:text-[#F0EAE1]"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="font-display italic text-sm leading-relaxed text-[#F0EAE1]/85">
                    {isEnglish
                      ? "Quiet nod to monochrome elegance, poised symmetry, and timeless ink — inspired subtly by Tomie."
                      : "Penghormatan halus pada estetika monokrom, simetri yang tenang, dan tinta klasik — terinspirasi lembut oleh Tomie."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </footer>
      </div>
    </section>
  );
}
