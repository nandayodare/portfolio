"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { PROFILE } from "../../data/portfolio";

export default function AboutSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [monoPortrait, setMonoPortrait] = useState(false);

  const paragraphs = isEnglish ? PROFILE.aboutStoryEn : PROFILE.aboutStoryId;

  const principles = isEnglish
    ? [
        {
          num: "01",
          title: "Check twice before presenting",
          note: "Formed from validating 3,100 medical compliance entries and audio QC datasets.",
        },
        {
          num: "02",
          title: "Design for the reader",
          note: "Clean hierarchy and whitespace make KPIs and trends effortless to scan.",
        },
        {
          num: "03",
          title: "Stay honest about what data shows",
          note: "Report patterns and scope accurately without overclaiming causality.",
        },
      ]
    : [
        {
          num: "01",
          title: "Periksa dua kali sebelum disajikan",
          note: "Terbentuk dari pengalaman memvalidasi 3.100 entri kepatuhan medis dan QC dataset.",
        },
        {
          num: "02",
          title: "Rancang untuk kemudahan pembaca",
          note: "Hierarki visual yang rapi membantu angka dan tren cepat dipahami.",
        },
        {
          num: "03",
          title: "Jujur pada apa yang ditunjukkan data",
          note: "Menyampaikan temuan dan cakupan secara akurat tanpa melebih-lebihkan.",
        },
      ];

  return (
    <section
      id="about"
      className="surface-sunlit scroll-mt-24 sm:scroll-mt-28 relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Botanical Reading Room Photo Composition (Real Photographs) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-[28px] bg-[#FAF8F1] border border-[#29312A]/12 p-5 sm:p-6 shadow-[0_24px_60px_-24px_rgba(32,59,47,0.18)]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.22em] text-[#687D57]">
                {isEnglish ? "Behind the Desk · Study Room" : "Di Balik Meja · Ruang Baca"}
              </span>
              <button
                type="button"
                onClick={() => setMonoPortrait((v) => !v)}
                className="font-mono-editorial text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full border border-[#29312A]/18 text-[#29312A]/75 hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                aria-pressed={monoPortrait}
              >
                {monoPortrait ? "Color" : "Mono"}
              </button>
            </div>

            {/* Primary Library Portrait */}
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#F3F0E6] border border-[#29312A]/10">
              <Image
                src={PROFILE.heroPortrait}
                alt={isEnglish ? "Firnanda Amalia in a quiet library" : "Firnanda Amalia di perpustakaan"}
                fill
                sizes="(max-width: 1024px) 92vw, 420px"
                className={`object-cover object-top transition-all duration-700 ${
                  monoPortrait ? "grayscale contrast-115" : ""
                }`}
              />
            </div>

            {/* Secondary Botanical & Study Thumbnails */}
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#29312A]/10">
                <Image
                  src={PROFILE.readingPortrait}
                  alt={isEnglish ? "Firnanda among bookshelves" : "Firnanda di antara rak buku"}
                  fill
                  sizes="220px"
                  className={`object-cover object-top transition-all duration-700 ${
                    monoPortrait ? "grayscale" : ""
                  }`}
                />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#29312A]/10">
                <Image
                  src={PROFILE.gardenPortrait}
                  alt={isEnglish ? "Firnanda beside white garden roses" : "Firnanda di taman bunga mawar putih"}
                  fill
                  sizes="220px"
                  className={`object-cover object-top transition-all duration-700 ${
                    monoPortrait ? "grayscale" : ""
                  }`}
                />
              </div>
            </div>

            <p className="mt-4 font-display italic text-sm text-[#85684D] text-center">
              {isEnglish
                ? "Curiosity, quiet books, and tidy spreadsheets."
                : "Rasa ingin tahu, buku yang tenang, dan data yang rapi."}
            </p>
          </div>
        </motion.div>

        {/* Right: Human Story & Editorial Margin Principles (No box repetition) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <div>
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
              {isEnglish ? "02 · About Me" : "02 · Tentang Saya"}
            </span>
            <h2 className="font-display font-light text-4xl sm:text-5xl lg:text-6xl text-[#203B2F] leading-[1.02] tracking-tight mt-3">
              {isEnglish ? (
                <>
                  The person behind <span className="italic text-[#85684D]">the desk</span>.
                </>
              ) : (
                <>
                  Sosok di balik <span className="italic text-[#85684D]">meja kerja</span>.
                </>
              )}
            </h2>
          </div>

          <div className="space-y-4 text-base sm:text-[17px] leading-[1.82] text-[#29312A]/86">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Unboxed Numbered Working Principles */}
          <div className="pt-5 border-t border-[#29312A]/12 divide-y divide-[#29312A]/10">
            {principles.map((item) => (
              <div
                key={item.num}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono-editorial text-xs text-[#85684D]">
                    {item.num}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-[#203B2F] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-xs sm:text-sm leading-relaxed text-[#29312A]/78">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
