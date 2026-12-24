"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const NAV_ITEMS = [
  { id: "about", idLabel: "Tentang", enLabel: "About" },
  { id: "tools", idLabel: "Keahlian", enLabel: "Tools" },
  { id: "brand", idLabel: "Karakter", enLabel: "Brand" },
  { id: "projects", idLabel: "Proyek", enLabel: "Projects" },
  { id: "experience", idLabel: "Pengalaman", enLabel: "Experience" },
  { id: "organizations", idLabel: "Organisasi", enLabel: "Organizations" },
  { id: "certificates", idLabel: "Sertifikat", enLabel: "Certificates" },
  { id: "contact", idLabel: "Kontak", enLabel: "Contact" },
];

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = ["home", ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none">
        <div
          className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-5 py-3 rounded-full backdrop-blur-xl transition-colors duration-300 pointer-events-auto"
          style={{
            backgroundColor: "var(--nav-bg)",
            border: "1px solid var(--nav-border)",
            color: "var(--nav-ink)",
          }}
        >
          {/* Editorial Monogram */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label={language === "en" ? "Back to top" : "Kembali ke atas"}
          >
            <span className="font-display italic text-xl font-semibold tracking-tight leading-none">
              F.A.
            </span>
            <span
              className="hidden sm:inline font-mono-editorial text-[10px] uppercase tracking-[0.28em]"
              style={{ color: "var(--nav-ink-muted)" }}
            >
              Archive
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label={language === "en" ? "Primary navigation" : "Navigasi utama"}
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="relative px-3 py-1.5 text-[11px] font-mono-editorial uppercase tracking-[0.18em] rounded-full transition-opacity duration-200 whitespace-nowrap"
                  style={{
                    color: isActive ? "var(--nav-ink)" : "var(--nav-ink-muted)",
                  }}
                >
                  {language === "en" ? item.enLabel : item.idLabel}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-3 right-3 bottom-0.5 h-[1px]"
                      style={{ backgroundColor: "var(--nav-ink)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={language === "en" ? "Language switcher" : "Pemilih bahasa"}
              className="flex items-center rounded-full p-0.5"
              style={{ border: "1px solid var(--nav-border)" }}
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                className="px-2.5 py-1 text-[10px] font-mono-editorial uppercase tracking-[0.16em] rounded-full transition-all"
                style={{
                  backgroundColor: language === "id" ? "var(--nav-ink)" : "transparent",
                  color: language === "id" ? "var(--canvas-bg)" : "var(--nav-ink-muted)",
                }}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className="px-2.5 py-1 text-[10px] font-mono-editorial uppercase tracking-[0.16em] rounded-full transition-all"
                style={{
                  backgroundColor: language === "en" ? "var(--nav-ink)" : "transparent",
                  color: language === "en" ? "var(--canvas-bg)" : "var(--nav-ink-muted)",
                }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5"
              style={{ border: "1px solid var(--nav-border)" }}
              aria-label={
                menuOpen
                  ? language === "en"
                    ? "Close navigation menu"
                    : "Tutup menu navigasi"
                  : language === "en"
                  ? "Open navigation menu"
                  : "Buka menu navigasi"
              }
              aria-expanded={menuOpen}
            >
              <span
                className="block w-4 h-[1px] transition-transform duration-200"
                style={{
                  backgroundColor: "var(--nav-ink)",
                  transform: menuOpen ? "translateY(3.5px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block w-4 h-[1px] transition-transform duration-200"
                style={{
                  backgroundColor: "var(--nav-ink)",
                  transform: menuOpen ? "translateY(-3.5px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#1A0F0A]/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[80%] max-w-xs bg-[#1A0F0A] text-[#F0EAE1] border-l border-[#F0EAE1]/15 p-8 pt-24 flex flex-col justify-between lg:hidden"
            >
              <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
                <button
                  type="button"
                  onClick={() => scrollTo("home")}
                  className="text-left font-display italic text-2xl tracking-tight border-b border-[#F0EAE1]/10 pb-3"
                >
                  {language === "en" ? "Home" : "Beranda"}
                </button>
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="flex items-baseline justify-between text-left border-b border-[#F0EAE1]/10 pb-3"
                  >
                    <span className="font-display text-2xl tracking-tight">
                      {language === "en" ? item.enLabel : item.idLabel}
                    </span>
                    <span className="font-mono-editorial text-[10px] text-[#F0EAE1]/45">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </nav>

              <p className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] text-[#F0EAE1]/45">
                Firnanda Amalia · Portfolio
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
