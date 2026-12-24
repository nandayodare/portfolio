"use client";

import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";
import { scrollToSection } from "../../lib/scroll";

export default function ContactSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [copied, setCopied] = useState(false);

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
      className="surface-sunlit scroll-mt-24 sm:scroll-mt-28 relative pt-12 pb-14 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto relative z-10 space-y-8">
        {/* Refined Forest Editorial Closing Card inside continuous sunlit canvas */}
        <div className="rounded-[28px] bg-[#203B2F] text-[#FAF8F1] p-7 sm:p-10 lg:p-12 shadow-[0_24px_65px_-28px_rgba(21,39,31,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-[#FAF8F1]/14">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#DDBB76]">
                {isEnglish ? "06 · Let's Connect" : "06 · Mari Terhubung"}
              </span>

              <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl text-[#FAF8F1] leading-[1.06] tracking-tight">
                {isEnglish ? (
                  <>
                    Looking for a thoughtful <span className="italic text-[#BBCB98]">Data Analyst</span> intern or collaborator?
                  </>
                ) : (
                  <>
                    Sedang mencari kandidat magang atau kolaborasi <span className="italic text-[#BBCB98]">Data Analyst</span>?
                  </>
                )}
              </h2>

              <p className="max-w-xl text-sm text-[#FAF8F1]/78 leading-relaxed">
                {isEnglish
                  ? "I welcome conversations about Data Analytics, Business Intelligence internships, dashboard projects, and UI/UX collaboration."
                  : "Saya terbuka untuk diskusi mengenai magang Data Analytics, Business Intelligence, proyek dashboard, serta kolaborasi desain produk digital."}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="w-full text-center px-6 py-3 rounded-full bg-[#FAF8F1] text-[#15271F] font-medium text-sm hover:bg-[#DDBB76] transition-colors"
              >
                {isEnglish ? "Send Email →" : "Kirim Email →"}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full px-6 py-3 rounded-full border border-[#FAF8F1]/25 text-[#FAF8F1] font-mono-editorial text-xs hover:border-[#DDBB76] transition-colors"
              >
                {copied
                  ? isEnglish
                    ? "Email Copied ✓"
                    : "Email Disalin ✓"
                  : isEnglish
                  ? `Copy: ${PROFILE.email}`
                  : `Salin: ${PROFILE.email}`}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.9fr_0.85fr_1.05fr] gap-6 pt-8">
            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#DDBB76] mb-1.5">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="editorial-link text-xs sm:text-sm text-[#FAF8F1] whitespace-nowrap"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#DDBB76] mb-1.5">
                {isEnglish ? "Phone" : "Telepon"}
              </p>
              <a
                href={PROFILE.phoneHref}
                className="editorial-link text-xs sm:text-sm text-[#FAF8F1]"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#DDBB76] mb-1.5">
                WhatsApp
              </p>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs sm:text-sm text-[#FAF8F1]"
              >
                {isEnglish ? "Message on WhatsApp ↗" : "Chat WhatsApp ↗"}
              </a>
            </div>

            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#DDBB76] mb-1.5">
                LinkedIn
              </p>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs sm:text-sm text-[#FAF8F1]"
              >
                in/firnandaamalia ↗
              </a>
            </div>

            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#DDBB76] mb-1.5">
                {isEnglish ? "Portfolio File" : "Dokumen"}
              </p>
              <a
                href={PROFILE.bootcampPortfolioPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs text-[#FAF8F1]/88"
              >
                {isEnglish ? "Bootcamp Portfolio PDF ↗" : "PDF Portofolio Bootcamp ↗"}
              </a>
            </div>
          </div>
        </div>

        {/* Calm Footer */}
        <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-2">
          <p className="font-mono-editorial text-[11px] text-[#29312A]/68">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.university} · {PROFILE.location}
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="editorial-link font-mono-editorial text-[11px] text-[#203B2F] font-medium"
          >
            {isEnglish ? "Back to the Desk ↑" : "Kembali ke Meja Kerja ↑"}
          </button>
        </footer>
      </div>
    </section>
  );
}
