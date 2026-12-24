"use client";

import React, { useEffect } from "react";
import { SECTION_ORDER } from "../data/portfolio";

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const SECTION_RGB = SECTION_ORDER.map((s) => ({
  ...s,
  rgb: hexToRgb(s.bg),
}));

export default function ScrollBackdrop() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = null;

    const applyColor = (rgb) => {
      const r = Math.round(rgb[0]);
      const g = Math.round(rgb[1]);
      const b = Math.round(rgb[2]);
      root.style.setProperty("--canvas-bg", `rgb(${r}, ${g}, ${b})`);
      // Keep navbar glass cohesive within the dark forest family
      root.style.setProperty("--nav-bg", `rgba(${Math.max(18, r - 6)}, ${Math.max(12, g - 6)}, ${Math.max(9, b - 6)}, 0.72)`);
      root.style.setProperty("--nav-ink", "#F0EAE1");
      root.style.setProperty("--nav-ink-muted", "rgba(240, 234, 225, 0.66)");
      root.style.setProperty("--nav-border", "rgba(240, 234, 225, 0.14)");
      root.style.setProperty("--cursor-color", "#F0EAE1");
    };

    const update = () => {
      rafId = null;
      const vh = window.innerHeight || 1;
      const focalY = vh * 0.5;

      const measured = SECTION_RGB.map((entry) => {
        const el = document.getElementById(entry.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { ...entry, top: rect.top, bottom: rect.bottom };
      }).filter(Boolean);

      if (measured.length === 0) return;

      let currentIdx = measured.findIndex(
        (m) => focalY >= m.top && focalY <= m.bottom
      );

      if (currentIdx === -1) {
        currentIdx = focalY < measured[0].top ? 0 : measured.length - 1;
      }

      const cur = measured[currentIdx];

      if (reducedMotion) {
        applyColor(cur.rgb);
        return;
      }

      // Generous, subtle transition band for fluid forest-tone breathing
      const band = Math.min(340, Math.max(160, vh * 0.38));
      const distTop = focalY - cur.top;
      const distBottom = cur.bottom - focalY;

      let rgb = cur.rgb;

      if (distTop < band && currentIdx > 0) {
        const prev = measured[currentIdx - 1];
        const t = smoothstep(0, band, distTop) * 0.5 + 0.5;
        rgb = [
          lerp(prev.rgb[0], cur.rgb[0], t),
          lerp(prev.rgb[1], cur.rgb[1], t),
          lerp(prev.rgb[2], cur.rgb[2], t),
        ];
      } else if (distBottom < band && currentIdx < measured.length - 1) {
        const next = measured[currentIdx + 1];
        const t = (1 - smoothstep(0, band, distBottom)) * 0.5;
        rgb = [
          lerp(cur.rgb[0], next.rgb[0], t),
          lerp(cur.rgb[1], next.rgb[1], t),
          lerp(cur.rgb[2], next.rgb[2], t),
        ];
      }

      applyColor(rgb);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Continuous Pine Grove base canvas */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-30 pointer-events-none"
        style={{ backgroundColor: "var(--canvas-bg)" }}
      />

      {/* Soft atmospheric lighting: Pine Grove lift + Iced Americano shadow + restrained Red Inferno warmth */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 pointer-events-none"
        style={{
          backgroundImage: [
            "radial-gradient(62% 50% at 18% 14%, rgba(34, 54, 49, 0.72) 0%, transparent 68%)",
            "radial-gradient(50% 42% at 88% 82%, rgba(64, 14, 14, 0.24) 0%, transparent 72%)",
            "radial-gradient(70% 55% at 80% 10%, rgba(26, 15, 10, 0.36) 0%, transparent 70%)",
            "radial-gradient(85% 65% at 50% 100%, rgba(26, 15, 10, 0.44) 0%, transparent 72%)",
          ].join(", "),
        }}
      />

      {/* Fine editorial film grain */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.042] editorial-grain"
      />
    </>
  );
}
