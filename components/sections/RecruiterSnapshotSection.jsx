"use client";

import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";
import { scrollToSection } from "../../lib/scroll";

export default function RecruiterSnapshotSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const entries = [
    {
      index: "01",
      label: isEnglish ? "Academic Track" : "Pendidikan",
      value: isEnglish ? "Information Systems" : "Sistem Informasi",
      note: `${PROFILE.university} · ${PROFILE.location}`,
    },
    {
      index: "02",
      label: isEnglish ? "Target Direction" : "Arah Karier",
      value: "Data Analyst & BI",
      note: isEnglish
        ? "Data Analytics, Business Intelligence & Internships"
        : "Data Analytics, Business Intelligence & Magang",
    },
    {
      index: "03",
      label: isEnglish ? "Secondary Craft" : "Minat Pendukung",
      value: isEnglish ? "UI/UX & Product" : "UI/UX & Produk Digital",
      note: isEnglish
        ? "Dashboard clarity, information hierarchy & web apps"
        : "Keterbacaan dashboard, hierarki UI & aplikasi web",
    },
    {
      index: "04",
      label: isEnglish ? "Featured Proof" : "Sorotan Karya",
      value: isEnglish ? "WiFi BI · FMCG · TrafficSaaS" : "WiFi BI · FMCG · TrafficSaaS",
      note: isEnglish
        ? "7 verified projects across analytics, UI/UX & operations"
        : "7 proyek terverifikasi di analitik, UI/UX & operasional",
    },
  ];

  return (
    <section
      id="snapshot"
      aria-label={isEnglish ? "Quick Recruiter Snapshot" : "Ringkasan Kandidat"}
      className="surface-sunlit scroll-mt-24 sm:scroll-mt-28 relative py-8 sm:py-12 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto">
        <div className="rounded-3xl bg-[#FAF8F1]/85 backdrop-blur-sm border border-[#29312A]/12 px-6 sm:px-8 py-6 sm:py-7 shadow-[0_18px_45px_-28px_rgba(32,59,47,0.2)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#29312A]/10">
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
              {isEnglish ? "Candidate Overview · Early-Career" : "Ringkasan Kandidat · Early-Career"}
            </span>
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="editorial-link font-mono-editorial text-[11px] text-[#203B2F] w-fit"
            >
              {isEnglish ? "Jump to Featured Case Studies ↓" : "Langsung ke Studi Kasus Utama ↓"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#29312A]/12">
            {entries.map((item, idx) => (
              <div
                key={item.index}
                className={`space-y-1.5 ${
                  idx > 0 ? "lg:pl-7" : ""
                } ${idx < entries.length - 1 ? "lg:pr-7" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#85684D]">
                    {item.label}
                  </span>
                  <span className="font-mono-editorial text-[10px] text-[#29312A]/40">
                    {item.index}
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-medium text-[#203B2F] leading-snug">
                  {item.value}
                </h2>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#29312A]/75">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
