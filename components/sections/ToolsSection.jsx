"use client";

import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { PROJECTS, SKILL_GROUPS } from "../../data/portfolio";
import { scrollToSection } from "../../lib/scroll";

export default function ToolsSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const [selectedGroup, setSelectedGroup] = useState("all");
  const [activeSkillName, setActiveSkillName] = useState("Power BI (DAX & Power Query)");

  const visibleGroups =
    selectedGroup === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  const allSkills = SKILL_GROUPS.flatMap((g) => g.skills);
  const activeSkill =
    allSkills.find((s) => s.name === activeSkillName) ?? allSkills[0];

  const linkedProjects = activeSkill
    ? PROJECTS.filter((p) => activeSkill.projectIds.includes(p.id))
    : [];

  const handleOpenLinkedProject = (projectId) => {
    scrollToSection("projects");
    window.dispatchEvent(
      new CustomEvent("open-project-case-study", { detail: { id: projectId } })
    );
  };

  return (
    <section
      id="tools"
      className="surface-sunlit surface-sage-aura scroll-mt-24 sm:scroll-mt-28 relative py-20 sm:py-24 px-5 sm:px-6 lg:px-10"
    >
      <div className="max-w-[1080px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-7 border-b border-[#29312A]/12">
          <div>
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.22em] text-[#687D57]">
              {isEnglish ? "04 · Skills & Toolkit" : "04 · Keahlian & Perangkat"}
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl text-[#203B2F] leading-[1.06] tracking-tight mt-2">
              {isEnglish ? (
                <>
                  Tools grounded in <span className="italic text-[#85684D]">evidence</span>.
                </>
              ) : (
                <>
                  Keahlian berbasis <span className="italic text-[#85684D]">proyek nyata</span>.
                </>
              )}
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm text-[#29312A]/78 leading-relaxed">
            {isEnglish
              ? "Select any tool to inspect its purpose and jump directly to supporting project case studies."
              : "Pilih perangkat untuk melihat kegunaannya dan membuka studi kasus yang mendukungnya."}
          </p>
        </div>

        {/* Group Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 py-6">
          <button
            type="button"
            onClick={() => setSelectedGroup("all")}
            className={`px-3.5 py-1.5 rounded-full font-mono-editorial text-xs transition-colors ${
              selectedGroup === "all"
                ? "bg-[#203B2F] text-[#FAF8F1] font-medium"
                : "bg-[#FAF8F1]/85 text-[#29312A]/80 border border-[#29312A]/14 hover:border-[#203B2F]/40"
            }`}
          >
            {isEnglish ? "All Areas" : "Semua Bidang"}
          </button>
          {SKILL_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedGroup(g.id)}
              className={`px-3.5 py-1.5 rounded-full font-mono-editorial text-xs transition-colors ${
                selectedGroup === g.id
                  ? "bg-[#203B2F] text-[#FAF8F1] font-medium"
                  : "bg-[#FAF8F1]/85 text-[#29312A]/80 border border-[#29312A]/14 hover:border-[#203B2F]/40"
              }`}
            >
              {isEnglish ? g.titleEn : g.titleId}
            </button>
          ))}
        </div>

        {/* Clean Hairline Skill Groups + Live Evidence Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 divide-y divide-[#29312A]/12 border-t border-[#29312A]/12">
            {visibleGroups.map((group) => (
              <div key={group.id} className="py-6 space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-2xl text-[#203B2F]">
                    {isEnglish ? group.titleEn : group.titleId}
                  </h3>
                  <p className="text-xs text-[#29312A]/68">
                    {isEnglish ? group.subtitleEn : group.subtitleId}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.skills.map((skill) => {
                    const selected = activeSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveSkillName(skill.name)}
                        onMouseEnter={() => setActiveSkillName(skill.name)}
                        aria-pressed={selected}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          selected
                            ? "bg-[#203B2F] text-[#FAF8F1]"
                            : "bg-[#FAF8F1]/90 text-[#29312A] border border-[#29312A]/14 hover:border-[#687D57]"
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Tool-to-Project Evidence Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-[#FAF8F1] text-[#29312A] p-6 sm:p-7 border border-[#29312A]/12 shadow-[0_18px_45px_-25px_rgba(32,59,47,0.22)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.22em] text-[#687D57]">
                {isEnglish ? "Selected Tool · Evidence" : "Perangkat Dipilih · Bukti"}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#DDBB76]" aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#203B2F]">
                {activeSkill.name}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#29312A]/82 mt-2">
                {isEnglish ? activeSkill.purposeEn : activeSkill.purposeId}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F3F0E6] border border-[#29312A]/10 p-3.5">
              <span className="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-[#85684D] block mb-1">
                {isEnglish ? "Applied In" : "Diterapkan Pada"}
              </span>
              <p className="text-xs sm:text-sm font-medium text-[#203B2F]">
                {isEnglish ? activeSkill.evidenceEn : activeSkill.evidenceId}
              </p>
            </div>

            {linkedProjects.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="font-mono-editorial text-[10px] uppercase tracking-[0.18em] text-[#687D57] block">
                  {isEnglish ? "Open Related Case Study" : "Buka Studi Kasus Terkait"}
                </span>
                <div className="flex flex-col gap-2">
                  {linkedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => handleOpenLinkedProject(proj.id)}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#203B2F] text-[#FAF8F1] text-left text-xs hover:bg-[#15271F] transition-colors"
                    >
                      <span className="truncate font-medium">
                        {isEnglish ? proj.titleEn : proj.title}
                      </span>
                      <span className="shrink-0 text-[#DDBB76]">→</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
