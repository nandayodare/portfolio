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
    };

    const update = () => {
      rafId = null;
      const vh = window.innerHeight || 1;
      const focalY = vh * 0.45;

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

      const band = Math.min(340, Math.max(160, vh * 0.4));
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
      {/* Continuous Warm Linen / Ivory / Soft Sage base canvas */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-30 pointer-events-none"
        style={{ backgroundColor: "var(--canvas-bg)" }}
      />

      {/* Soft morning sunlight filtering through trees + dappled organic sage canopy shadows */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 pointer-events-none"
        style={{
          backgroundImage: [
            "radial-gradient(64% 52% at 88% 10%, rgba(221, 187, 118, 0.22) 0%, transparent 72%)",
            "radial-gradient(56% 52% at 10% 34%, rgba(166, 184, 154, 0.2) 0%, transparent 72%)",
            "radial-gradient(60% 48% at 84% 68%, rgba(104, 125, 87, 0.14) 0%, transparent 74%)",
            "radial-gradient(68% 54% at 24% 92%, rgba(32, 59, 47, 0.1) 0%, transparent 74%)",
          ].join(", "),
        }}
      />

      {/* Fine sunlit reading-room paper grain */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.028] botanical-grain"
      />
    </>
  );
}
