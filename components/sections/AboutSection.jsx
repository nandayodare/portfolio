"use client";

import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";

const LanyardCanvas = dynamic(() => import("./LanyardCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-[270px] h-[390px] rounded-[22px] border border-[#F0EAE1]/15 bg-[#1A0F0A]/40 animate-pulse" />
  ),
});

export default function AboutSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section
      id="about"
      className="theme-dark relative py-28 lg:py-40 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center relative z-10">
        {/* Left: Interactive 3D ID Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative h-[480px] sm:h-[540px] rounded-[32px] overflow-hidden flex flex-col items-center justify-center"
          style={{
            background: "linear-gradient(180deg, rgba(26,15,10,0.42) 0%, rgba(26,15,10,0.12) 100%)",
            border: "1px solid var(--rule)",
          }}
        >
          <div className="w-full h-full">
            <LanyardCanvas
              photoUrl={PROFILE.lanyardPortrait}
              isEnglish={isEnglish}
            />
          </div>
          <p
            className="absolute bottom-5 inset-x-0 text-center font-mono-editorial text-[10px] uppercase tracking-[0.28em] pointer-events-none"
            style={{ color: "var(--ink-subtle)" }}
          >
            {isEnglish ? "Drag or Click to Rotate ID" : "Seret atau Klik untuk Memutar ID"}
          </p>
        </motion.div>

        {/* Right: Editorial Biography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="flex items-center gap-4">
            <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
              01
            </span>
            <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
            <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
              {isEnglish ? "About Me" : "Tentang Saya"}
            </span>
          </div>

          <h2
            className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
            style={{ color: "var(--ink)" }}
          >
            {isEnglish ? (
              <>
                Precision with a <span className="italic">human</span> perspective.
              </>
            ) : (
              <>
                Ketelitian dengan sudut pandang <span className="italic">manusia</span>.
              </>
            )}
          </h2>

          <p
            className="text-base sm:text-lg font-light leading-[1.85] max-w-2xl"
            style={{ color: "var(--ink-muted)" }}
          >
            <span className="font-medium" style={{ color: "var(--ink)" }}>
              {PROFILE.name}
            </span>{" "}
            {isEnglish ? PROFILE.bioEn : PROFILE.bioId}
          </p>

          {/* Compact Editorial Fact Ledger */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8"
            style={{ borderTop: "1px solid var(--rule)" }}
          >
            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--ink-subtle)" }}>
                {isEnglish ? "Education" : "Pendidikan"}
              </p>
              <p className="font-display text-2xl mt-2" style={{ color: "var(--ink)" }}>
                {PROFILE.university}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Information Systems" : "Sistem Informasi"}
              </p>
            </div>
            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--ink-subtle)" }}>
                {isEnglish ? "Focus" : "Fokus"}
              </p>
              <p className="font-display text-2xl mt-2 italic" style={{ color: "var(--ink)" }}>
                Data &amp; BI
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Analytics, Reporting & QC" : "Analitik, Reporting & QC"}
              </p>
            </div>
            <div>
              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]" style={{ color: "var(--ink-subtle)" }}>
                {isEnglish ? "Base" : "Domisili"}
              </p>
              <p className="font-display text-2xl mt-2" style={{ color: "var(--ink)" }}>
                Tangerang
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--ink-muted)" }}>
                Indonesia
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
