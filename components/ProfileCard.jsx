"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import "../styles/ProfileCard.css";

export default function ProfileCard({
  name = "Firnanda Amalia",
  title = "Data Analytics & BI",
  handle = "+62 853-1157-2582",
  email = "firnandaamalia05@gmail.com",
  avatarUrl = "/optimized/img/ipusnas.webp",
  linkedinUrl = "https://www.linkedin.com/in/firnandaamalia",
  isEnglish = false,
}) {
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const [monochrome, setMonochrome] = useState(false);

  const updateTransform = useCallback((clientX, clientY) => {
    if (!cardRef.current || !wrapRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const offsetY = clientY - rect.top;
    const px = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    const py = Math.max(0, Math.min(100, (offsetY / rect.height) * 100));

    const rotateY = ((px - 50) / 50) * 9;
    const rotateX = -((py - 50) / 50) * 8;

    const wrap = wrapRef.current;
    wrap.style.setProperty("--pointer-x", `${px}%`);
    wrap.style.setProperty("--pointer-y", `${py}%`);
    wrap.style.setProperty("--rotate-x", `${rotateX.toFixed(2)}deg`);
    wrap.style.setProperty("--rotate-y", `${rotateY.toFixed(2)}deg`);
    wrap.style.setProperty("--card-opacity", "1");
  }, []);

  const resetTransform = useCallback(() => {
    if (!wrapRef.current) return;
    const wrap = wrapRef.current;
    wrap.style.setProperty("--pointer-x", "50%");
    wrap.style.setProperty("--pointer-y", "50%");
    wrap.style.setProperty("--rotate-x", "0deg");
    wrap.style.setProperty("--rotate-y", "0deg");
    wrap.style.setProperty("--card-opacity", "0");
    wrap.classList.remove("active");
  }, []);

  return (
    <div className="pc-card-container">
      <div ref={wrapRef} className="pc-card-wrapper">
        <article
          ref={cardRef}
          className="pc-card"
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              updateTransform(e.clientX, e.clientY);
            }
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse" && wrapRef.current) {
              wrapRef.current.classList.add("active");
            }
          }}
          onPointerLeave={resetTransform}
        >
          <div className="pc-inside">
            <div className="pc-shine" aria-hidden="true" />
            <div className="pc-glare" aria-hidden="true" />

            {/* Top Editorial Index Bar */}
            <div className="relative z-10 flex items-center justify-between px-6 pt-5 pb-3">
              <span className="font-mono-editorial text-[9px] uppercase tracking-[0.3em] text-[#F0EAE1]/55">
                Dossier · 2026
              </span>
              <button
                type="button"
                onClick={() => setMonochrome((m) => !m)}
                className="font-mono-editorial text-[9px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full border border-[#F0EAE1]/20 text-[#F0EAE1]/75 hover:bg-[#F0EAE1] hover:text-[#1A0F0A] transition-colors"
                aria-pressed={monochrome}
                title={
                  isEnglish
                    ? "Toggle monochrome editorial film look"
                    : "Ubah ke mode monokrom editorial"
                }
              >
                {monochrome ? "Color" : "Mono"}
              </button>
            </div>

            {/* Portrait Frame */}
            <div className="pc-avatar-content px-6">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#F0EAE1]/15 bg-[#120A07]">
                <Image
                  src={avatarUrl}
                  alt={name}
                  fill
                  priority
                  sizes="(max-width: 768px) 310px, 340px"
                  className={`object-cover object-top transition-all duration-700 ${
                    monochrome
                      ? "grayscale contrast-125"
                      : "grayscale-[18%] contrast-[1.03] group-hover:grayscale-0"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A0F0A]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-2xl leading-none font-medium tracking-tight text-[#F0EAE1]">
                      {name}
                    </h3>
                    <p className="font-mono-editorial text-[9px] uppercase tracking-[0.26em] text-[#F0EAE1]/72 mt-1.5">
                      {title}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display italic text-lg text-[#F0EAE1]/65"
                  >
                    ·
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Info Bar */}
            <div className="pc-user-info">
              <div className="min-w-0 flex flex-col gap-0.5">
                <a
                  href={`tel:${handle.replace(/[^+\d]/g, "")}`}
                  className="font-mono-editorial text-[11px] text-[#F0EAE1] truncate hover:underline underline-offset-4"
                >
                  {handle}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="font-mono-editorial text-[10px] text-[#F0EAE1]/60 truncate hover:text-[#F0EAE1] transition-colors"
                >
                  {email}
                </a>
              </div>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pc-contact-btn"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
