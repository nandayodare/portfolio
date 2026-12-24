"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";
import { scrollToSection } from "../../lib/scroll";
import LivingAnalystDesk from "../LivingAnalystDesk";

export default function HeroSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section
      id="home"
      className="surface-sunlit scroll-mt-24 sm:scroll-mt-28 relative min-h-[84vh] flex items-center px-5 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-12 lg:pb-16"
    >
      <div className="max-w-[1080px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 relative z-10">
        {/* Left: Clear Recruiter Positioning within 5-10 seconds */}
        <div className="lg:col-span-6 min-w-0 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2.5 max-w-full px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[#FAF8F1] border border-[#29312A]/12 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#687D57] shrink-0" aria-hidden="true" />
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.14em] leading-snug text-[#203B2F]">
              {isEnglish
                ? "Information Systems · Data Analytics & BI"
                : "Sistem Informasi · Data Analytics & BI"}
            </span>
          </div>

          <p className="font-display italic text-xl sm:text-2xl text-[#85684D] mb-2">
            {PROFILE.name}
          </p>

          <h1 className="font-display font-normal text-[clamp(2.15rem,4.2vw,3.65rem)] leading-[1.06] tracking-[-0.025em] text-[#29312A]">
            {isEnglish ? PROFILE.heroHeadlineEn : PROFILE.heroHeadlineId}
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-[1.72] text-[#29312A]/82">
            {isEnglish ? PROFILE.heroLeadEn : PROFILE.heroLeadId}
          </p>

          {/* CTA Hierarchy: Explore My Work -> Let's Connect -> LinkedIn */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="px-7 py-3.5 rounded-full bg-[#203B2F] text-[#FAF8F1] font-medium text-sm tracking-wide hover:bg-[#15271F] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_28px_-10px_rgba(32,59,47,0.45)]"
            >
              {isEnglish ? "Explore My Work" : "Lihat Karya Saya"}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="px-6 py-3.5 rounded-full bg-[#FAF8F1] text-[#203B2F] border border-[#203B2F]/25 font-medium text-sm tracking-wide hover:border-[#203B2F] transition-colors"
            >
              {isEnglish ? "Let's Connect" : "Mari Terhubung"}
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono-editorial text-xs text-[#85684D] py-2 ml-1"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Right: The Living Analyst's Desk */}
        <motion.div
          initial={{ opacity: 0.96, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 min-w-0 w-full"
        >
          <LivingAnalystDesk isEnglish={isEnglish} />
        </motion.div>
      </div>
    </section>
  );
}
