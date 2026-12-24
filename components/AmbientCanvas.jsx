"use client";

import React, { useMemo, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  WebGLErrorBoundary,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "./WebGLErrorBoundary";

function MinimalForestDust() {
  const pointsRef = useRef(null);
  const count = 180;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 24634.6345;
      const s3 = Math.sin(i * 39.425) * 19283.4712;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      arr[i * 3] = (r1 - 0.5) * 28;
      arr[i * 3 + 1] = (r2 - 0.5) * 18;
      arr[i * 3 + 2] = (r3 - 0.5) * 10;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.008;
    pointsRef.current.position.y = Math.sin(t * 0.09) * 0.25;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#F0EAE1"
        size={0.032}
        transparent
        opacity={0.18}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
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
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 12], fov: 45 }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "low-power",
          }}
        >
          <Suspense fallback={null}>
            <MinimalForestDust />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
