"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import { scrollToSection } from "../lib/scroll";
import { usePrefersReducedMotion } from "./WebGLErrorBoundary";

export default function LivingAnalystDesk({ isEnglish = false }) {
  const frameRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState(null);
  const [activeNote, setActiveNote] = useState(null); // "notebook" | "folder" | "plant" | null

  const goTo = (id) => {
    setActiveNote(null);
    scrollToSection(id);
  };

  const toggleNote = (noteId, triggerEl) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setActiveNote((cur) => (cur === noteId ? null : noteId));
  };

  const closeNote = useCallback(() => {
    setActiveNote(null);
    if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === "function") {
      lastTriggerRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!activeNote) return;
    if (closeBtnRef.current) closeBtnRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeNote();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeNote, closeNote]);

  const handlePointerMove = useCallback(
    (e) => {
      if (reducedMotion || e.pointerType !== "mouse" || !frameRef.current) return;
      const rect = frameRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setTilt({ x: nx, y: ny });
    },
    [reducedMotion]
  );

  const resetTilt = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setHoveredId(null);
  }, []);

  const handleHotspotAction = (spot, event) => {
    if (spot.kind === "scroll") {
      goTo(spot.target);
    } else {
      toggleNote(spot.target, event?.currentTarget);
    }
  };

  const hotspots = [
    {
      id: "laptop",
      label: isEnglish ? "Laptop · Explore My Work" : "Laptop · Lihat Proyek",
      short: isEnglish ? "Work" : "Karya",
      kind: "scroll",
      target: "projects",
    },
    {
      id: "notebook",
      label: isEnglish ? "Notebook · About My Thinking" : "Buku Catatan · Pola Pikir",
      short: isEnglish ? "Thinking" : "Pola Pikir",
      kind: "note",
      target: "notebook",
    },
    {
      id: "books",
      label: isEnglish ? "Books · My Toolkit" : "Rak Buku · Keahlian",
      short: isEnglish ? "Toolkit" : "Keahlian",
      kind: "scroll",
      target: "tools",
    },
    {
      id: "calendar",
      label: isEnglish ? "Calendar · My Experience" : "Kalender · Pengalaman",
      short: isEnglish ? "Experience" : "Pengalaman",
      kind: "scroll",
      target: "experience",
    },
    {
      id: "folder",
      label: isEnglish ? "Dossier · Portfolio & Resume Status" : "Map Dokumen · Portofolio & CV",
      short: isEnglish ? "Documents" : "Dokumen",
      kind: "note",
      target: "folder",
    },
    {
      id: "plant",
      label: isEnglish ? "Botanical Note · Personal" : "Tanaman · Catatan Personal",
      short: isEnglish ? "Note" : "Catatan",
      kind: "note",
      target: "plant",
    },
  ];

  const activeHotspot = hotspots.find((h) => h.id === hoveredId);

  return (
    <div className="relative w-full max-w-[600px] mx-auto select-none">
      {/* Interactive Scene Window & Desk Stage */}
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        className="relative rounded-[28px] overflow-hidden border border-[#29312A]/15 bg-[#FAF8F1] shadow-[0_28px_70px_-22px_rgba(21,39,31,0.22)]"
        style={{
          transform: reducedMotion
            ? "none"
            : `perspective(1200px) rotateY(${(tilt.x * 2.2).toFixed(2)}deg) rotateX(${(-tilt.y * 1.8).toFixed(2)}deg)`,
          transition: "transform 0.25s ease-out",
        }}
      >
        {/* Top Interactive Room Bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#29312A]/10 bg-[#FAF8F1]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#687D57]" />
            <span className="font-mono-editorial text-[11px] uppercase tracking-[0.18em] text-[#29312A]/75">
              {isEnglish ? "The Living Analyst's Desk" : "Meja Kerja Analis"}
            </span>
          </div>
          <span className="font-mono-editorial text-[11px] text-[#85684D] min-h-[16px]">
            {activeHotspot
              ? activeHotspot.label
              : isEnglish
              ? "Click objects to explore"
              : "Klik objek untuk menjelajah"}
          </span>
        </div>

        {/* 2.5D Botanical Reading Room + Desk SVG Scene */}
        <div className="relative aspect-[6/4.7] w-full overflow-hidden bg-gradient-to-b from-[#EDE8D8] via-[#E5DFCD] to-[#D9D1BC]">
          <svg
            viewBox="0 0 600 470"
            className="w-full h-full block"
            role="img"
            aria-label={
              isEnglish
                ? "Interactive botanical analyst desk with laptop, notebook, stacked books, calendar, folder, and indoor plants beside a sunlit forest window"
                : "Ilustrasi interaktif meja kerja analis bernuansa botani dengan laptop, buku catatan, buku, kalender, map dokumen, dan tanaman di dekat jendela hutan"
            }
          >
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EAEFD9" />
                <stop offset="55%" stopColor="#CEDAB9" />
                <stop offset="100%" stopColor="#9DB28F" />
              </linearGradient>
              <linearGradient id="sunBeamGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DDBB76" stopOpacity="0.44" />
                <stop offset="100%" stopColor="#FAF8F1" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="woodTop" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#9C7D5E" />
                <stop offset="55%" stopColor="#85684D" />
                <stop offset="100%" stopColor="#72563D" />
              </linearGradient>
              <linearGradient id="lampGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DDBB76" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#DDBB76" stopOpacity="0" />
              </linearGradient>
              <clipPath id="windowClip">
                <rect x="78" y="30" width="334" height="208" rx="14" />
              </clipPath>
            </defs>

            {/* Wall & Warm Sunlit Wash */}
            <rect x="0" y="0" width="600" height="315" fill="#EDE7D6" />
            <ellipse cx="258" cy="145" rx="255" ry="135" fill="#FAF8F1" opacity="0.46" />

            {/* SUNLIT FOREST WINDOW (Back layer with gentle parallax & layered trees) */}
            <g
              style={{
                transform: reducedMotion
                  ? "none"
                  : `translate(${(tilt.x * -5).toFixed(1)}px, ${(tilt.y * -4).toFixed(1)}px)`,
                transition: "transform 0.3s ease-out",
              }}
            >
              {/* Window Frame */}
              <rect x="70" y="22" width="350" height="224" rx="18" fill="#FAF8F1" stroke="#85684D" strokeWidth="3" />
              <g clipPath="url(#windowClip)">
                <rect x="78" y="30" width="334" height="208" fill="url(#skyGrad)" />
                {/* Distant misty forest hills & conifer silhouettes */}
                <path d="M70 186 Q155 138 242 174 T420 162 L420 245 L70 245 Z" fill="#687D57" opacity="0.52" />
                <polygon points="168,184 180,126 192,184" fill="#203B2F" opacity="0.34" />
                <polygon points="205,188 219,118 233,188" fill="#203B2F" opacity="0.42" />
                <polygon points="274,190 290,112 306,190" fill="#203B2F" opacity="0.36" />
                <polygon points="315,188 327,132 339,188" fill="#687D57" opacity="0.45" />
                <path d="M70 205 Q175 162 280 195 T420 185 L420 245 L70 245 Z" fill="#203B2F" opacity="0.74" />
                {/* Closer swaying tree canopies & branches */}
                <g className="animate-leaf-sway-slow">
                  <circle cx="114" cy="110" r="50" fill="#203B2F" opacity="0.82" />
                  <circle cx="148" cy="134" r="38" fill="#687D57" opacity="0.78" />
                  <circle cx="96" cy="152" r="30" fill="#BBCB98" opacity="0.48" />
                </g>
                <g className="animate-leaf-sway">
                  <circle cx="376" cy="105" r="54" fill="#203B2F" opacity="0.8" />
                  <circle cx="334" cy="128" r="36" fill="#BBCB98" opacity="0.55" />
                  <circle cx="395" cy="148" r="34" fill="#687D57" opacity="0.74" />
                </g>
                {/* Morning sun disk & filtering beams */}
                <circle cx="255" cy="76" r="24" fill="#DDBB76" opacity="0.68" />
                <polygon points="205,30 330,30 430,240 165,240" fill="url(#sunBeamGrad)" className="animate-sunbeam" />
                <polygon points="242,30 282,30 345,240 220,240" fill="url(#sunBeamGrad)" className="animate-sunbeam" />
              </g>
              {/* Window Mullions */}
              <line x1="245" y1="30" x2="245" y2="238" stroke="#FAF8F1" strokeWidth="5" />
              <line x1="78" y1="138" x2="412" y2="138" stroke="#FAF8F1" strokeWidth="5" />
              {/* Wooden Window Sill */}
              <rect x="64" y="236" width="362" height="12" rx="4" fill="#85684D" />
            </g>

            {/* SECOND INDOOR PLANT ON LEFT WINDOWSILL (Sansevieria / Snake Leaf) */}
            <g className="animate-leaf-sway-slow">
              <rect x="78" y="216" width="22" height="20" rx="4" fill="#FAF8F1" stroke="#85684D" strokeWidth="1.4" />
              <path d="M84 216 Q80 192 86 178 Q91 195 88 216 Z" fill="#203B2F" />
              <path d="M89 216 Q91 188 95 174 Q98 196 93 216 Z" fill="#687D57" />
              <path d="M94 216 Q99 198 102 186 Q102 204 97 216 Z" fill="#BBCB98" />
            </g>

            {/* WALL FLOATING BOOKSHELF (Right Side) */}
            <g>
              <rect x="444" y="96" width="122" height="10" rx="3" fill="#85684D" />
              <path d="M456 106 L456 122 M554 106 L554 122" stroke="#6B523B" strokeWidth="3" strokeLinecap="round" />
              {/* Trailing Botanical Pot on Shelf */}
              <g className="animate-leaf-sway-slow">
                <rect x="522" y="68" width="24" height="28" rx="4" fill="#FAF8F1" stroke="#85684D" strokeWidth="1.5" />
                <path d="M534 68 C525 50 515 55 516 68 C520 75 530 72 534 68 Z" fill="#687D57" />
                <path d="M536 68 C546 48 558 55 552 70 C546 76 538 72 536 68 Z" fill="#203B2F" />
                <path d="M535 66 C532 45 544 40 544 58 Z" fill="#BBCB98" />
                {/* Gentle trailing vine */}
                <path d="M542 84 Q554 96 549 112" fill="none" stroke="#687D57" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="551" cy="98" r="3" fill="#BBCB98" />
                <circle cx="549" cy="112" r="2.8" fill="#203B2F" />
              </g>
              {/* Framed Leaf Sketch on Shelf */}
              <rect x="454" y="54" width="34" height="42" rx="3" fill="#FAF8F1" stroke="#85684D" strokeWidth="2" />
              <path d="M471 86 C462 78 463 66 471 62 C479 66 480 78 471 86 Z" fill="#A6B89A" opacity="0.85" />
              <line x1="471" y1="66" x2="471" y2="85" stroke="#203B2F" strokeWidth="1" opacity="0.55" />
            </g>

            {/* Ambient Sunbeams Crossing Room */}
            <polygon
              points="145,140 375,140 490,410 110,410"
              fill="url(#sunBeamGrad)"
              className="animate-sunbeam pointer-events-none"
            />

            {/* Floating Sunlit Dust Motes */}
            <g className="animate-dust pointer-events-none">
              <circle cx="195" cy="185" r="2.2" fill="#DDBB76" opacity="0.7" />
              <circle cx="290" cy="155" r="1.8" fill="#FAF8F1" opacity="0.8" />
              <circle cx="345" cy="215" r="2.5" fill="#DDBB76" opacity="0.65" />
              <circle cx="235" cy="245" r="1.6" fill="#FAF8F1" opacity="0.7" />
              <circle cx="420" cy="220" r="2" fill="#DDBB76" opacity="0.55" />
            </g>

            {/* WOODEN ANALYST DESK */}
            <g>
              <rect x="44" y="346" width="18" height="124" fill="#634A34" />
              <rect x="538" y="346" width="18" height="124" fill="#634A34" />
              <rect x="34" y="330" width="532" height="24" rx="4" fill="#6F543D" />
              <rect x="255" y="338" width="90" height="8" rx="4" fill="#DDBB76" opacity="0.7" />
              <polygon points="18,332 582,332 552,272 48,272" fill="url(#woodTop)" stroke="#5E4631" strokeWidth="1.5" />
              {/* Subtle wood grain highlights */}
              <line x1="76" y1="288" x2="148" y2="288" stroke="#FAF8F1" strokeWidth="1" opacity="0.12" />
              <line x1="430" y1="284" x2="512" y2="284" stroke="#FAF8F1" strokeWidth="1" opacity="0.12" />
              {/* Soft Forest Desk Mat */}
              <polygon points="175,323 418,323 402,282 192,282" fill="#203B2F" opacity="0.88" />
            </g>

            {/* DESK LAMP (Left) */}
            <g>
              <ellipse cx="96" cy="296" rx="20" ry="6" fill="#15271F" opacity="0.18" />
              <ellipse cx="96" cy="292" rx="18" ry="5.5" fill="#203B2F" />
              <path d="M96 290 L82 222 L120 198" fill="none" stroke="#85684D" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points="108,200 144,188 152,216 114,218" fill="#203B2F" />
              <polygon points="116,216 150,214 195,310 100,310" fill="url(#lampGlow)" className="pointer-events-none" />
            </g>

            {/* INTERACTIVE 04: CALENDAR */}
            <g
              role="button"
              tabIndex={0}
              aria-label={hotspots[3].label}
              onClick={(e) => handleHotspotAction(hotspots[3], e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleHotspotAction(hotspots[3], e);
                }
              }}
              onMouseEnter={() => setHoveredId("calendar")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("calendar")}
              onBlur={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="130"
                y="236"
                width="54"
                height="50"
                rx="6"
                fill="#FAF8F1"
                stroke={hoveredId === "calendar" ? "#DDBB76" : "#85684D"}
                strokeWidth={hoveredId === "calendar" ? "2.8" : "1.8"}
              />
              <rect x="130" y="236" width="54" height="14" rx="5" fill="#203B2F" />
              <text x="157" y="246" textAnchor="middle" fontSize="7.5" fill="#FAF8F1" fontFamily="monospace">
                2026
              </text>
              <text x="157" y="271" textAnchor="middle" fontSize="14" fontWeight="600" fill="#29312A" fontFamily="serif">
                EXP
              </text>
              <circle cx="141" cy="236" r="2" fill="#DDBB76" />
              <circle cx="173" cy="236" r="2" fill="#DDBB76" />
            </g>

            {/* INTERACTIVE 01: LAPTOP WITH LIVE MINI DASHBOARD */}
            <g
              role="button"
              tabIndex={0}
              aria-label={hotspots[0].label}
              onClick={(e) => handleHotspotAction(hotspots[0], e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleHotspotAction(hotspots[0], e);
                }
              }}
              onMouseEnter={() => setHoveredId("laptop")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("laptop")}
              onBlur={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
            >
              <ellipse cx="298" cy="306" rx="82" ry="10" fill="#15271F" opacity="0.22" />
              <rect
                x="224"
                y="186"
                width="148"
                height="98"
                rx="8"
                fill="#29312A"
                stroke={hoveredId === "laptop" ? "#DDBB76" : "#687D57"}
                strokeWidth={hoveredId === "laptop" ? "3" : "1.5"}
              />
              <rect x="232" y="194" width="132" height="82" rx="4" fill="#FAF8F1" />
              <rect x="232" y="194" width="132" height="14" rx="3" fill="#203B2F" />
              <circle cx="240" cy="201" r="2.2" fill="#DDBB76" />
              <circle cx="247" cy="201" r="2.2" fill="#BBCB98" />
              <rect x="256" y="199" width="46" height="4" rx="2" fill="#FAF8F1" opacity="0.7" />
              <rect x="238" y="213" width="36" height="18" rx="3" fill="#F3F0E6" stroke="#A6B89A" strokeWidth="0.8" />
              <rect x="242" y="217" width="18" height="3" rx="1.5" fill="#687D57" />
              <rect x="242" y="223" width="26" height="4" rx="2" fill="#203B2F" />
              <rect x="279" y="213" width="36" height="18" rx="3" fill="#F3F0E6" stroke="#A6B89A" strokeWidth="0.8" />
              <rect x="283" y="217" width="16" height="3" rx="1.5" fill="#85684D" />
              <rect x="283" y="223" width="24" height="4" rx="2" fill="#203B2F" />
              <rect x="320" y="213" width="38" height="18" rx="3" fill="#203B2F" />
              <rect x="325" y="219" width="22" height="5" rx="2" fill="#DDBB76" />
              <rect x="238" y="236" width="60" height="34" rx="3" fill="#F3F0E6" />
              <rect x="245" y="252" width="7" height="14" rx="1.5" fill="#687D57" className="animate-chart-bar" />
              <rect x="256" y="246" width="7" height="20" rx="1.5" fill="#203B2F" className="animate-chart-bar" />
              <rect x="267" y="249" width="7" height="17" rx="1.5" fill="#85684D" className="animate-chart-bar" />
              <rect x="278" y="242" width="7" height="24" rx="1.5" fill="#DDBB76" className="animate-chart-bar" />
              <rect x="303" y="236" width="55" height="34" rx="3" fill="#F3F0E6" />
              <polyline
                points="309,263 321,256 333,258 345,246 353,242"
                fill="none"
                stroke="#203B2F"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="353" cy="242" r="2.6" fill="#DDBB76" />
              <polygon points="212,306 384,306 372,284 224,284" fill="#D8D2C0" stroke="#85684D" strokeWidth="1.2" />
              <polygon points="234,298 362,298 358,289 238,289" fill="#29312A" opacity="0.22" />
            </g>

            {/* INTERACTIVE 02: OPEN NOTEBOOK */}
            <g
              role="button"
              tabIndex={0}
              aria-label={hotspots[1].label}
              onClick={(e) => handleHotspotAction(hotspots[1], e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleHotspotAction(hotspots[1], e);
                }
              }}
              onMouseEnter={() => setHoveredId("notebook")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("notebook")}
              onBlur={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
            >
              <polygon
                points="154,321 226,321 232,292 164,292"
                fill="#FAF8F1"
                stroke={hoveredId === "notebook" ? "#DDBB76" : "#85684D"}
                strokeWidth={hoveredId === "notebook" ? "2.6" : "1.5"}
              />
              <line x1="194" y1="292" x2="190" y2="321" stroke="#85684D" strokeWidth="1.2" />
              <line x1="168" y1="300" x2="186" y2="300" stroke="#687D57" strokeWidth="1.5" />
              <line x1="166" y1="306" x2="185" y2="306" stroke="#29312A" strokeWidth="1" opacity="0.45" />
              <line x1="165" y1="312" x2="183" y2="312" stroke="#29312A" strokeWidth="1" opacity="0.45" />
              <polyline points="199,313 207,306 215,309 223,299" fill="none" stroke="#203B2F" strokeWidth="1.6" />
              <line x1="144" y1="318" x2="152" y2="294" stroke="#DDBB76" strokeWidth="3.2" strokeLinecap="round" />
            </g>

            {/* COZY CERAMIC MUG WITH STEAM */}
            <g>
              <ellipse cx="406" cy="306" rx="14" ry="5" fill="#15271F" opacity="0.2" />
              <rect x="394" y="286" width="22" height="20" rx="5" fill="#FAF8F1" stroke="#85684D" strokeWidth="1.5" />
              <path d="M416 291 C423 291 423 301 416 301" fill="none" stroke="#85684D" strokeWidth="2" />
              <path d="M401 281 Q398 273 403 268" fill="none" stroke="#FAF8F1" strokeWidth="1.8" strokeLinecap="round" className="animate-steam" />
              <path d="M408 282 Q411 274 407 267" fill="none" stroke="#FAF8F1" strokeWidth="1.6" strokeLinecap="round" className="animate-steam" />
            </g>

            {/* INTERACTIVE 03: STACKED BOOKS */}
            <g
              role="button"
              tabIndex={0}
              aria-label={hotspots[2].label}
              onClick={(e) => handleHotspotAction(hotspots[2], e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleHotspotAction(hotspots[2], e);
                }
              }}
              onMouseEnter={() => setHoveredId("books")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("books")}
              onBlur={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="430"
                y="272"
                width="82"
                height="16"
                rx="3"
                fill="#203B2F"
                stroke={hoveredId === "books" ? "#DDBB76" : "#15271F"}
                strokeWidth={hoveredId === "books" ? "2.4" : "1"}
              />
              <rect x="436" y="276" width="38" height="4" rx="2" fill="#DDBB76" opacity="0.75" />
              <rect
                x="436"
                y="256"
                width="74"
                height="15"
                rx="3"
                fill="#687D57"
                stroke={hoveredId === "books" ? "#DDBB76" : "#203B2F"}
                strokeWidth={hoveredId === "books" ? "2.4" : "1"}
              />
              <rect x="442" y="261" width="32" height="3.5" rx="1.5" fill="#FAF8F1" opacity="0.8" />
              <rect
                x="442"
                y="241"
                width="64"
                height="14"
                rx="3"
                fill="#FAF8F1"
                stroke={hoveredId === "books" ? "#DDBB76" : "#85684D"}
                strokeWidth={hoveredId === "books" ? "2.4" : "1.4"}
              />
              <rect x="448" y="246" width="24" height="3" rx="1.5" fill="#85684D" />
            </g>

            {/* INTERACTIVE 05: PORTFOLIO FOLDER */}
            <g
              role="button"
              tabIndex={0}
              aria-label={hotspots[4].label}
              onClick={(e) => handleHotspotAction(hotspots[4], e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleHotspotAction(hotspots[4], e);
                }
              }}
              onMouseEnter={() => setHoveredId("folder")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("folder")}
              onBlur={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
            >
              <polygon
                points="428,318 504,318 514,296 438,296"
                fill="#DDBB76"
                stroke={hoveredId === "folder" ? "#203B2F" : "#85684D"}
                strokeWidth={hoveredId === "folder" ? "2.6" : "1.5"}
              />
              <polygon points="440,296 466,296 470,290 444,290" fill="#85684D" />
              <rect x="452" y="303" width="34" height="8" rx="2" fill="#FAF8F1" opacity="0.9" />
            </g>

            {/* INTERACTIVE 06: BOTANICAL MONSTERA PLANT */}
            <g
              role="button"
              tabIndex={0}
              aria-label={hotspots[5].label}
              onClick={(e) => handleHotspotAction(hotspots[5], e)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleHotspotAction(hotspots[5], e);
                }
              }}
              onMouseEnter={() => setHoveredId("plant")}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId("plant")}
              onBlur={() => setHoveredId(null)}
              className="cursor-pointer focus:outline-none"
              style={{
                transform: reducedMotion
                  ? "none"
                  : `translate(${(tilt.x * 4).toFixed(1)}px, ${(tilt.y * 3).toFixed(1)}px)`,
                transition: "transform 0.3s ease-out",
              }}
            >
              <polygon
                points="514,322 558,322 564,284 508,284"
                fill="#FAF8F1"
                stroke={hoveredId === "plant" ? "#DDBB76" : "#85684D"}
                strokeWidth={hoveredId === "plant" ? "2.8" : "1.8"}
              />
              <rect x="504" y="278" width="64" height="9" rx="4" fill="#A6B89A" />
              <g className="animate-leaf-sway">
                <path d="M536 278 C516 254 504 226 520 212 C536 218 542 252 536 278 Z" fill="#203B2F" />
                <path d="M536 278 C550 246 574 224 584 236 C578 258 558 272 536 278 Z" fill="#687D57" />
                <path d="M534 278 C532 238 544 198 558 202 C564 222 552 258 534 278 Z" fill="#BBCB98" />
                <path d="M532 278 C504 268 488 248 498 236 C512 240 524 258 532 278 Z" fill="#687D57" />
              </g>
            </g>
          </svg>

          {/* Subtle Interactive Note Popover inside Desk Scene */}
          <AnimatePresence>
            {activeNote && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                role="dialog"
                aria-modal="false"
                aria-label={isEnglish ? "Desk object note" : "Catatan objek meja"}
                className="absolute inset-x-4 bottom-4 sm:left-auto sm:right-5 sm:w-[340px] rounded-2xl bg-[#FAF8F1]/96 backdrop-blur-md border border-[#203B2F]/20 p-5 shadow-2xl text-[#29312A] z-20"
              >
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <span className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#687D57]">
                    {activeNote === "notebook"
                      ? isEnglish
                        ? "Notebook · Analytical Mindset"
                        : "Buku Catatan · Cara Berpikir"
                      : activeNote === "folder"
                      ? isEnglish
                        ? "Dossier · Portfolio & Resume"
                        : "Map Dokumen · Portofolio & CV"
                      : isEnglish
                      ? "Botanical Note · Personal"
                      : "Catatan Botani · Personal"}
                  </span>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeNote}
                    aria-label={isEnglish ? "Close note" : "Tutup catatan"}
                    className="w-7 h-7 rounded-full border border-[#29312A]/20 flex items-center justify-center text-xs hover:bg-[#203B2F] hover:text-[#FAF8F1] transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {activeNote === "notebook" && (
                  <div className="space-y-3">
                    <p className="font-display text-lg leading-snug text-[#203B2F]">
                      {isEnglish
                        ? "Every dashboard starts with clean structure."
                        : "Setiap dashboard berawal dari struktur data yang rapi."}
                    </p>
                    <p className="text-xs leading-relaxed text-[#29312A]/80">
                      {isEnglish
                        ? "Before building charts, I check missing values, standardize formats, and ask what decision a reader needs to make within five seconds."
                        : "Sebelum merancang grafik, saya memeriksa kelengkapan data, menstandarkan format, dan memastikan pembaca bisa menangkap informasi utama dengan cepat."}
                    </p>
                    <button
                      type="button"
                      onClick={() => goTo("about")}
                      className="editorial-link font-mono-editorial text-[11px] text-[#203B2F] font-medium"
                    >
                      {isEnglish ? "Read My Story →" : "Baca Cerita Saya →"}
                    </button>
                  </div>
                )}

                {activeNote === "folder" && (
                  <div className="space-y-3">
                    <p className="font-display text-lg leading-snug text-[#203B2F]">
                      {isEnglish ? "Bootcamp Portfolio & Contact" : "Portofolio Bootcamp & Kontak"}
                    </p>
                    <p className="text-xs leading-relaxed text-[#29312A]/78">
                      {isEnglish
                        ? "A standalone CV PDF is not yet included in this repository. You can review the verified bootcamp portfolio PDF or reach out directly via LinkedIn or email:"
                        : "File CV PDF terpisah belum tersedia di repositori ini. Anda dapat melihat dokumen portofolio bootcamp atau menghubungi saya langsung melalui LinkedIn atau email:"}
                    </p>
                    <div className="flex flex-col gap-2 pt-1">
                      <a
                        href={PROFILE.bootcampPortfolioPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#203B2F] hover:underline"
                      >
                        ↗ {isEnglish ? "Data Analyst Bootcamp Portfolio (PDF)" : "Portofolio Bootcamp Data Analyst (PDF)"}
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#85684D] hover:underline"
                      >
                        ↗ {isEnglish ? "Connect on LinkedIn" : "Hubungi via LinkedIn"}
                      </a>
                    </div>
                  </div>
                )}

                {activeNote === "plant" && (
                  <div className="space-y-2.5">
                    <p className="font-display text-lg leading-snug text-[#203B2F]">
                      {isEnglish ? "Quiet focus & steady growth" : "Fokus yang tenang & bertumbuh"}
                    </p>
                    <p className="text-xs leading-relaxed text-[#29312A]/80">
                      {isEnglish
                        ? "I like workspaces that feel calm, structured, and expressive — balancing analytical clarity with a thoughtful eye for detail and monochrome editorial charm."
                        : "Saya menyukai ruang kerja yang terasa tenang, teratur, dan ekspresif — memadukan ketelitian analitik dengan kepekaan visual dan nuansa editorial yang rapi."}
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible Quick-Explore Object Chips */}
        <div className="px-4 py-3 bg-[#FAF8F1] border-t border-[#29312A]/10 flex flex-wrap items-center gap-1.5">
          {hotspots.map((spot) => {
            const isSelected = hoveredId === spot.id || activeNote === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={(e) => handleHotspotAction(spot, e)}
                onMouseEnter={() => setHoveredId(spot.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`px-3 py-1 rounded-full font-mono-editorial text-[11px] transition-colors ${
                  isSelected
                    ? "bg-[#203B2F] text-[#FAF8F1]"
                    : "bg-[#F3F0E6] text-[#29312A]/80 hover:bg-[#A6B89A]/35"
                }`}
              >
                {spot.short}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
