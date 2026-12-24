"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { BRAND_TRAITS } from "../../data/portfolio";

export default function BrandSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section
      id="brand"
      className="theme-dark relative py-28 lg:py-36 px-6 lg:px-10 overflow-hidden"
    >
      {/* Restrained Red Inferno atmospheric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(52% 48% at 78% 42%, rgba(64, 14, 14, 0.34) 0%, transparent 72%)",
        }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
                03
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Personal Brand" : "Karakter Personal"}
              </span>
            </div>

            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  What I <span className="italic">bring</span> to the room.
                </>
              ) : (
                <>
                  Kualitas yang saya <span className="italic">bawa</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {isEnglish
              ? "Five qualities that shape how I approach work, collaboration, and learning."
              : "Lima kualitas yang membentuk cara saya bekerja, berkolaborasi, dan belajar."}
          </p>
        </div>

        {/* 5 Editorial Trait Cards — 3 Top + 2 Centered */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {BRAND_TRAITS.map((item, idx) => {
            const offset =
              idx === 3 ? "md:col-start-2" : idx === 4 ? "md:col-start-4" : "";

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className={`md:col-span-2 ${offset} group rounded-[24px] p-8 flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:-translate-y-1`}
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--rule)",
                }}
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="font-mono-editorial text-[10px] tracking-[0.28em]" style={{ color: "var(--ink-subtle)" }}>
                    {item.id}
                  </span>
                  <span
                    className="font-mono-editorial text-[10px] uppercase tracking-[0.24em]"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {isEnglish ? item.labelEn : item.labelId}
                  </span>
                </div>

                <div>
                  <h3
                    className="font-display italic text-3xl sm:text-4xl font-normal tracking-tight leading-none mb-4"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.word.charAt(0) + item.word.slice(1).toLowerCase()}
                  </h3>
                  <p className="text-sm leading-relaxed font-light" style={{ color: "var(--ink-muted)" }}>
                    {isEnglish ? item.descriptionEn : item.descriptionId}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
