"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { ECOSYSTEM_SKILLS, TOOLS } from "../../data/portfolio";

export default function ToolsSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section
      id="tools"
      className="theme-dark relative py-28 lg:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12" style={{ borderBottom: "1px solid var(--rule)" }}>
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
                02
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Tools & Expertise" : "Perangkat & Keahlian"}
              </span>
            </div>
            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  Analytical <span className="italic">craft</span> &amp; instruments.
                </>
              ) : (
                <>
                  Instrumen &amp; <span className="italic">keahlian</span> analitik.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {isEnglish
              ? "The core tools used daily for querying, cleansing, auditing, and visualizing business and operational datasets."
              : "Perangkat utama yang digunakan untuk querying, cleansing, audit, dan visualisasi data bisnis maupun operasional."}
          </p>
        </div>

        {/* 6 Core Tool Cards in Balanced Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
          {TOOLS.map((tool, idx) => (
            <motion.article
              key={tool.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="group py-10 flex flex-col justify-between transition-colors duration-300"
              style={{ borderBottom: "1px solid var(--rule)" }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.26em]" style={{ color: "var(--ink-subtle)" }}>
                    {tool.index}
                  </span>
                  <span
                    className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full"
                    style={{
                      color: "var(--ink)",
                      border: "1px solid var(--rule-strong)",
                    }}
                  >
                    {tool.level}
                  </span>
                </div>

                <h3
                  className="font-display text-3xl sm:text-4xl font-normal tracking-tight mb-4 group-hover:italic transition-all"
                  style={{ color: "var(--ink)" }}
                >
                  {tool.title}
                </h3>

                <p className="text-sm leading-relaxed font-light" style={{ color: "var(--ink-muted)" }}>
                  {isEnglish ? tool.descEn : tool.descId}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Supporting Ecosystem Strip */}
        <div className="mt-14 pt-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
          <span className="font-mono-editorial text-[10px] uppercase tracking-[0.28em] shrink-0" style={{ color: "var(--ink-subtle)" }}>
            {isEnglish ? "Also Applied Across Projects" : "Turut Digunakan di Proyek"}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {ECOSYSTEM_SKILLS.map((skill) => (
              <span
                key={skill}
                className="font-mono-editorial text-[11px] px-3.5 py-1.5 rounded-full transition-colors duration-200 hover:bg-[#F0EAE1] hover:text-[#1A0F0A]"
                style={{
                  border: "1px solid var(--rule)",
                  color: "var(--ink-muted)",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
