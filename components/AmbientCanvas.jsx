"use client";

import React, { useEffect, useMemo, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  WebGLErrorBoundary,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./WebGLErrorBoundary";

function createMotePositions(count, seedOffset, spreadX, spreadY, spreadZ) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const idx = i + seedOffset;
    const s1 = Math.sin(idx * 12.9898) * 43758.5453;
    const s2 = Math.sin(idx * 78.233) * 24634.6345;
    const s3 = Math.sin(idx * 39.425) * 19283.4712;
    arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * spreadX;
    arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * spreadY;
    arr[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * spreadZ;
  }
  return arr;
}

function SunlitDustLayers() {
  const nearRef = useRef(null);
  const farRef = useRef(null);
  const nearMatRef = useRef(null);
  const farMatRef = useRef(null);
  const elapsedRef = useRef(0);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerSmooth = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const onPointerMove = (e) => {
      pointerTarget.current.x = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      pointerTarget.current.y = -(e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const nearPositions = useMemo(() => createMotePositions(78, 1, 24, 15, 5), []);
  const farPositions = useMemo(() => createMotePositions(72, 250, 30, 18, 8), []);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    pointerSmooth.current.x += (pointerTarget.current.x - pointerSmooth.current.x) * 0.028;
    pointerSmooth.current.y += (pointerTarget.current.y - pointerSmooth.current.y) * 0.028;

    const px = pointerSmooth.current.x;
    const py = pointerSmooth.current.y;

    if (nearRef.current) {
      nearRef.current.rotation.y = t * 0.008 + px * 0.038;
      nearRef.current.rotation.x = py * 0.025;
      nearRef.current.position.y = Math.sin(t * 0.16) * 0.32 + py * 0.24;
      nearRef.current.position.x = Math.cos(t * 0.11) * 0.18 + px * 0.28;
    }

    if (farRef.current) {
      farRef.current.rotation.y = -t * 0.0045 - px * 0.02;
      farRef.current.position.y = Math.cos(t * 0.12) * 0.22 - py * 0.12;
      farRef.current.position.x = -px * 0.14;
    }

    // Gentle sunlit shimmer across ambient light cycles
    if (nearMatRef.current) {
      nearMatRef.current.opacity = 0.28 + Math.sin(t * 0.45) * 0.08;
    }
    if (farMatRef.current) {
      farMatRef.current.opacity = 0.2 + Math.cos(t * 0.35) * 0.06;
    }
  });

  return (
    <group>
      {/* Near warm sunlit amber dust motes */}
      <points ref={nearRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nearPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={nearMatRef}
          color="#C59849"
          size={0.044}
          transparent
          opacity={0.3}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Distant soft moss-sage dust motes */}
      <points ref={farRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[farPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={farMatRef}
          color="#687D57"
          size={0.032}
          transparent
          opacity={0.22}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function AmbientCanvas() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = usePrefersReducedMotion();

  if (!webglSupported || reducedMotion) {
    return null;
  }

  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-[5] pointer-events-none"
      >
        <Canvas
          dpr={[1, 1.35]}
          camera={{ position: [0, 0, 12], fov: 45 }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
          }}
        >
          <Suspense fallback={null}>
            <SunlitDustLayers />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
