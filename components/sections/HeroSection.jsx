"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";
import ProfileCard from "../ProfileCard";

export default function HeroSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="theme-dark relative min-h-screen flex items-center px-6 lg:px-10 pt-28 pb-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] items-center gap-14 lg:gap-16 relative z-10">
        {/* Left Editorial Masthead */}
        <div className="flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
            <span
              className="font-mono-editorial text-[11px] uppercase tracking-[0.34em]"
              style={{ color: "var(--ink-muted)" }}
            >
              {isEnglish ? "Editorial Portfolio · Vol. 01" : "Portofolio Editorial · Vol. 01"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-light text-[clamp(3.6rem,8.4vw,7.6rem)] leading-[0.88] tracking-[-0.03em]"
            style={{ color: "var(--ink)" }}
          >
            <span className="block">{PROFILE.firstName}</span>
            <span className="block italic pl-4 sm:pl-10 md:pl-14">
              {PROFILE.lastName}
              <span className="not-italic text-[#400E0E] bg-[#F0EAE1] inline-block w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ml-3 align-baseline" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-lg text-base sm:text-lg font-light leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            {isEnglish ? PROFILE.roleEn : PROFILE.roleId}.{" "}
            {isEnglish
              ? "Turning structured datasets into calm, decisive clarity."
              : "Mengolah data terstruktur menjadi kejelasan yang tenang dan presisi."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="px-7 py-3.5 rounded-full font-mono-editorial text-[11px] uppercase tracking-[0.22em] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-ink)" }}
            >
              {isEnglish ? "Selected Works" : "Karya Pilihan"}
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="editorial-link font-mono-editorial text-[11px] uppercase tracking-[0.22em] py-2"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? "Get in Touch" : "Hubungi Saya"}
              <span aria-hidden="true">→</span>
            </button>
          </motion.div>

          {/* Subtle Editorial Index Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-14 pt-6 w-full max-w-lg flex flex-wrap items-center justify-between gap-4"
            style={{ borderTop: "1px solid var(--rule)" }}
          >
            <span
              className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]"
              style={{ color: "var(--ink-subtle)" }}
            >
              {PROFILE.university} · {PROFILE.location}
            </span>
            <span
              className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]"
              style={{ color: "var(--ink-subtle)" }}
            >
              {isEnglish ? "Scroll to Read ↓" : "Gulir untuk Membaca ↓"}
            </span>
          </motion.div>
        </div>

        {/* Right 3D Tilting Portrait Dossier Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex justify-center lg:justify-end"
        >
          <ProfileCard
            name={PROFILE.name}
            title={isEnglish ? "Data Analytics & BI" : "Analitik Data & BI"}
            handle={PROFILE.phone}
            email={PROFILE.email}
            avatarUrl={PROFILE.heroPortrait}
            linkedinUrl={PROFILE.linkedin}
            isEnglish={isEnglish}
          />
        </motion.div>
      </div>
    </section>
  );
}
