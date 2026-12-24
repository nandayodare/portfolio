"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "./WebGLErrorBoundary";

export default function EditorialCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [isDesktopFinePointer, setIsDesktopFinePointer] = useState(false);

  const mouseX = useSpring(-100, { stiffness: 700, damping: 42 });
  const mouseY = useSpring(-100, { stiffness: 700, damping: 42 });
  const ringX = useSpring(-100, { stiffness: 260, damping: 28 });
  const ringY = useSpring(-100, { stiffness: 260, damping: 28 });

  useEffect(() => {
    const check = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      setIsDesktopFinePointer(!coarse && window.innerWidth > 1024);
    };

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    check();
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", check, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", check);
    };
  }, [mouseX, mouseY, ringX, ringY]);

  if (reducedMotion || !isDesktopFinePointer) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: mouseX, y: mouseY, backgroundColor: "var(--cursor-color)" }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-85"
      />
      <motion.div
        style={{ x: ringX, y: ringY, borderColor: "var(--cursor-color)" }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border -translate-x-1/2 -translate-y-1/2 opacity-25"
      />
    </div>
  );
}
