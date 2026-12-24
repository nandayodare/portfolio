"use client";

import React from "react";

/**
 * Multi-depth botanical atmosphere:
 * - Distant misty forest horizon & conifer silhouettes
 * - Soft sunlight filtering from upper right
 * - Mid-ground & foreground gentle branches framing wide desktop edges
 * Strictly pointer-events-none and restrained opacity so text, charts,
 * navigation, and interactive controls stay completely unobstructed.
 */
export default function BotanicalAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Distant hazy forest treeline across lower horizon (subtle depth on all screens) */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 opacity-[0.07] text-[#203B2F]"
        fill="currentColor"
      >
        <path d="M0,220 L0,168 Q120,126 240,152 T480,144 T740,158 T1020,138 T1260,154 T1440,140 L1440,220 Z" />
        {/* Soft distant conifer silhouettes */}
        <polygon points="82,165 98,96 114,165" opacity="0.7" />
        <polygon points="118,168 138,84 158,168" opacity="0.85" />
        <polygon points="1240,160 1258,92 1276,160" opacity="0.7" />
        <polygon points="1282,164 1304,76 1326,164" opacity="0.85" />
        <polygon points="1340,166 1358,104 1376,166" opacity="0.65" />
      </svg>

      {/* Upper-right sunlit tree canopy & swaying olive/botanical branches (desktop margins) */}
      <svg
        viewBox="0 0 380 380"
        className="hidden lg:block absolute -top-8 -right-10 w-80 h-80 opacity-[0.13] text-[#203B2F] animate-leaf-sway-slow"
        fill="currentColor"
      >
        {/* Main branch */}
        <path d="M372,14 C306,42 252,88 202,148 C195,156 205,164 212,155 C258,100 310,56 376,28 Z" />
        <path d="M292,72 C248,66 212,80 188,106 C220,112 258,98 292,72 Z" />
        <path d="M322,52 C314,18 286,-2 260,8 C274,34 298,48 322,52 Z" />
        <path d="M244,116 C204,118 172,140 158,168 C192,166 226,144 244,116 Z" />
        <path d="M268,96 C284,132 274,170 246,190 C236,158 244,124 268,96 Z" />
        <path d="M208,154 C174,166 152,194 150,224 C180,212 202,186 208,154 Z" />
        <path d="M342,88 C362,120 356,156 334,178 C322,146 324,112 342,88 Z" />
      </svg>

      {/* Dappled sunbeam cast shadow near upper-right canopy */}
      <div
        className="hidden lg:block absolute -top-20 right-12 w-72 h-96 rounded-full blur-3xl opacity-30 animate-sunbeam"
        style={{
          background:
            "radial-gradient(circle, rgba(221, 187, 118, 0.42) 0%, rgba(187, 203, 152, 0.16) 55%, transparent 78%)",
        }}
      />

      {/* Mid-left layered foliage shadow silhouette */}
      <svg
        viewBox="0 0 320 420"
        className="hidden xl:block absolute top-[34%] -left-14 w-64 h-80 opacity-[0.09] text-[#687D57] animate-leaf-sway"
        fill="currentColor"
      >
        <path d="M8,390 C46,306 94,234 154,180 C162,172 170,181 162,189 C104,240 58,310 22,396 Z" />
        <path d="M64,292 C44,254 52,212 78,188 C90,220 86,260 64,292 Z" />
        <path d="M102,248 C138,240 172,258 190,286 C154,290 122,276 102,248 Z" />
        <path d="M126,216 C112,180 122,144 146,124 C156,156 150,190 126,216 Z" />
        <path d="M36,338 C12,308 10,270 28,244 C46,272 50,308 36,338 Z" />
      </svg>

      {/* Bottom-left soft fern canopy framing */}
      <svg
        viewBox="0 0 300 300"
        className="hidden lg:block absolute -bottom-10 -left-10 w-64 h-64 opacity-[0.11] text-[#203B2F] animate-leaf-sway-slow"
        fill="currentColor"
      >
        <path d="M10,295 C52,240 100,194 156,162 C164,157 170,166 162,171 C108,202 62,246 22,300 Z" />
        <path d="M68,236 C54,202 64,168 88,150 C96,178 90,210 68,236 Z" />
        <path d="M102,204 C134,198 164,212 180,236 C150,240 120,228 102,204 Z" />
        <path d="M126,184 C114,152 124,120 146,104 C154,132 148,162 126,184 Z" />
      </svg>
    </div>
  );
}
