"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { EXPERIENCES } from "../../data/portfolio";

export default function ExperienceSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  return (
    <section
      id="experience"
      className="theme-dark relative py-28 lg:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-6" style={{ borderBottom: "1px solid var(--rule)" }}>
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-subtle)" }}>
                05
              </span>
              <span className="w-10 h-[1px]" style={{ backgroundColor: "var(--rule-strong)" }} />
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.34em]" style={{ color: "var(--ink-muted)" }}>
                {isEnglish ? "Career Ledger" : "Rekam Jejak"}
              </span>
            </div>

            <h2
              className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-[-0.025em]"
              style={{ color: "var(--ink)" }}
            >
              {isEnglish ? (
                <>
                  Work <span className="italic">Experience</span>.
                </>
              ) : (
                <>
                  Pengalaman <span className="italic">Kerja</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {isEnglish
              ? "Listed in reverse chronological order across mentoring, quality control, web analytics, and medical data compliance."
              : "Disusun secara kronologis terbalik mencakup mentoring, quality control, web analytics, dan kepatuhan data medis."}
          </p>
        </div>

        {/* Editorial Timeline Rows */}
        <div>
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.05 }}
              className="group py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              style={{ borderBottom: "1px solid var(--rule)" }}
            >
              {/* Meta Column */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono-editorial text-[10px] tracking-[0.26em]" style={{ color: "var(--ink-subtle)" }}>
                    {exp.id}
                  </span>
                  <span
                    className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full"
                    style={{
                      border: "1px solid var(--rule-strong)",
                      color: "var(--ink)",
                    }}
                  >
                    {exp.type}
                  </span>
                </div>

                <p className="font-mono-editorial text-xs uppercase tracking-[0.18em]" style={{ color: "var(--ink-muted)" }}>
                  {isEnglish ? exp.periodEn : exp.periodId}
                </p>

                <p className="font-mono-editorial text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--ink-subtle)" }}>
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
              </div>

              {/* Role & Description Column */}
              <div className="lg:col-span-8 space-y-4">
                <h3
                  className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.04] tracking-tight group-hover:italic transition-all"
                  style={{ color: "var(--ink)" }}
                >
                  {exp.role}
                </h3>
                <p
                  className="text-sm sm:text-base font-light leading-[1.85] max-w-3xl pl-5"
                  style={{
                    color: "var(--ink-muted)",
                    borderLeft: "1px solid var(--rule-strong)",
                  }}
                >
                  {isEnglish ? exp.descEn : exp.descId}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
