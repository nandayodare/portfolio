"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { scrollToSection } from "../lib/scroll";

const NAV_ITEMS = [
  { id: "home", idLabel: "Beranda", enLabel: "Home" },
  { id: "projects", idLabel: "Karya", enLabel: "Work" },
  { id: "about", idLabel: "Tentang", enLabel: "About" },
  { id: "experience", idLabel: "Pengalaman", enLabel: "Experience" },
  { id: "tools", idLabel: "Keahlian", enLabel: "Toolkit" },
  { id: "certificates", idLabel: "Sertifikat", enLabel: "Certificates" },
  { id: "contact", idLabel: "Kontak", enLabel: "Contact" },
];

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const drawerCloseRef = useRef(null);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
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

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      menuBtnRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!menuOpen) return;
    drawerCloseRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const navigateTo = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-2.5 sm:pt-3 pointer-events-none">
        <div
          className="max-w-[1080px] mx-auto flex items-center justify-between gap-4 px-4 sm:px-5 py-2 rounded-full backdrop-blur-xl shadow-[0_8px_28px_rgba(21,39,31,0.08)] transition-colors duration-300 pointer-events-auto"
          style={{
            backgroundColor: "var(--nav-bg)",
            border: "1px solid var(--nav-border)",
            color: "var(--nav-ink)",
          }}
        >
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="flex items-center gap-2.5 shrink-0 text-left"
            aria-label={language === "en" ? "Back to top" : "Kembali ke atas"}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#687D57] inline-block" aria-hidden="true" />
            <span className="font-display italic text-lg sm:text-xl font-medium tracking-tight leading-none">
              Firnanda Amalia
            </span>
          </button>

          {/* Desktop Links */}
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
                  onClick={() => navigateTo(item.id)}
                  className="relative px-3.5 py-1.5 text-xs font-medium tracking-wide rounded-full transition-colors duration-200 whitespace-nowrap"
                  style={{
                    color: isActive ? "var(--nav-ink)" : "var(--nav-ink-muted)",
                  }}
                >
                  {language === "en" ? item.enLabel : item.idLabel}
                  {isActive && (
                    <motion.span
                      layoutId="desk-nav-pill"
                      className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-[#687D57]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Language Switcher & Mobile Menu */}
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
                className="px-2.5 py-1 text-[11px] font-mono-editorial uppercase rounded-full transition-all"
                style={{
                  backgroundColor: language === "id" ? "#203B2F" : "transparent",
                  color: language === "id" ? "#FAF8F1" : "var(--nav-ink-muted)",
                }}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className="px-2.5 py-1 text-[11px] font-mono-editorial uppercase rounded-full transition-all"
                style={{
                  backgroundColor: language === "en" ? "#203B2F" : "transparent",
                  color: language === "en" ? "#FAF8F1" : "var(--nav-ink-muted)",
                }}
              >
                EN
              </button>
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5"
              style={{ border: "1px solid var(--nav-border)" }}
              aria-label={
                menuOpen
                  ? language === "en"
                    ? "Close menu"
                    : "Tutup menu"
                  : language === "en"
                  ? "Open menu"
                  : "Buka menu"
              }
              aria-expanded={menuOpen}
            >
              <span
                className="block w-4 h-[1.5px] transition-transform duration-200"
                style={{
                  backgroundColor: "var(--nav-ink)",
                  transform: menuOpen ? "translateY(3.5px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block w-4 h-[1.5px] transition-transform duration-200"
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
              onClick={closeMenu}
              className="fixed inset-0 z-[110] bg-[#15271F]/65 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label={language === "en" ? "Mobile navigation" : "Navigasi mobile"}
              className="fixed top-0 right-0 bottom-0 z-[120] w-[82%] max-w-xs bg-[#FAF8F1] text-[#29312A] border-l border-[#29312A]/12 p-7 pt-6 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#29312A]/12">
                  <span className="font-display italic text-lg text-[#203B2F]">
                    Firnanda Amalia
                  </span>
                  <button
                    ref={drawerCloseRef}
                    type="button"
                    onClick={closeMenu}
                    aria-label={language === "en" ? "Close menu" : "Tutup menu"}
                    className="w-9 h-9 rounded-full border border-[#29312A]/20 text-[#29312A] flex items-center justify-center text-sm hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
                  {NAV_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="flex items-baseline justify-between text-left border-b border-[#29312A]/10 pb-3 hover:text-[#203B2F]"
                    >
                      <span className="font-display text-2xl tracking-tight">
                        {language === "en" ? item.enLabel : item.idLabel}
                      </span>
                      <span className="font-mono-editorial text-[10px] text-[#687D57]">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>

              <p className="font-mono-editorial text-[11px] text-[#29312A]/60">
                The Living Analyst&apos;s Desk · Firnanda Amalia
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
