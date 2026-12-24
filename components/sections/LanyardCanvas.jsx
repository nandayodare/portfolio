"use client";

import React, { useEffect, useMemo, useRef, useState, Suspense } from "react";
import Image from "next/image";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  RoundedBox,
  Center,
  ContactShadows,
  useMask,
  Text,
} from "@react-three/drei";
import * as THREE from "three";
import {
  WebGLErrorBoundary,
  usePrefersReducedMotion,
  useWebGLSupport,
} from "../WebGLErrorBoundary";

function DataOrbiter({ radius, color, op, rotX, rotY, speed, scaleX = 1.55, posY = 0 }) {
  const pointsRef = useRef(null);
  const stencil = useMask(1, false);

  const particles = useMemo(() => {
    const geo = new THREE.TorusGeometry(radius, 0.008, 10, 80);
    const count = 180;
    const positions = new Float32Array(count * 3);
    const posAttribute = geo.getAttribute("position");
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(((Math.sin(i * 19.19) + 1) * 0.5) * (posAttribute.count - 1));
      const jitter = (seed) => (Math.sin(seed) * 0.5) * 0.1;
      positions[i * 3] = posAttribute.getX(idx) + jitter(i * 3.1);
      positions[i * 3 + 1] = posAttribute.getY(idx) + jitter(i * 7.3);
      positions[i * 3 + 2] = posAttribute.getZ(idx) + jitter(i * 11.7);
    }
    geo.dispose();
    return positions;
  }, [radius]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.z = t * speed;
      pointsRef.current.material.opacity = ((Math.sin(t * 1.4) + 1) * 0.12) + op * 0.65;
    }
  });

  return (
    <group position={[0, posY, 0]} rotation={[rotX, rotY, 0]} scale={[scaleX, 1, 1]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={color}
          size={0.03}
          transparent
          opacity={op}
          sizeAttenuation
          depthWrite={false}
          {...stencil}
        />
      </points>
    </group>
  );
}

function OrbitGlobe() {
  return (
    <group>
      <DataOrbiter radius={1.72} color="#F0EAE1" op={0.32} rotX={Math.PI / 2} rotY={0} speed={0.18} scaleX={1.5} posY={0} />
      <DataOrbiter radius={1.62} color="#400E0E" op={0.34} rotX={1.48} rotY={-0.08} speed={-0.12} scaleX={1.48} posY={-1.05} />
    </group>
  );
}

function HologramCard({ photoUrl }) {
  const texture = useLoader(THREE.TextureLoader, photoUrl);

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.35}>
      {/* Stencil Mask */}
      <RoundedBox args={[2.51, 3.81, 0.2]} radius={0.16} smoothness={4}>
        <meshBasicMaterial
          colorWrite={false}
          depthWrite={false}
          stencilWrite={true}
          stencilRef={1}
          stencilFunc={THREE.AlwaysStencilFunc}
        />
      </RoundedBox>

      {/* Main Obsidian Card Body (Iced Americano) */}
      <RoundedBox args={[2.5, 3.8, 0.1]} radius={0.15} smoothness={4}>
        <meshStandardMaterial color="#1A0F0A" metalness={0.55} roughness={0.38} />
      </RoundedBox>

      {/* Subtle Warm Porcelain Hairline Rim */}
      <RoundedBox args={[2.53, 3.83, 0.08]} radius={0.16} smoothness={4}>
        <meshStandardMaterial
          color="#F0EAE1"
          emissive="#F0EAE1"
          emissiveIntensity={0.18}
          transparent
          opacity={0.24}
          side={THREE.BackSide}
        />
      </RoundedBox>

      {/* Front Portrait */}
      <mesh position={[0, 0.56, 0.052]}>
        <planeGeometry args={[2.12, 2.25]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      <Text position={[0, -0.84, 0.06]} fontSize={0.18} color="#F0EAE1" anchorX="center">
        FIRNANDA AMALIA
      </Text>
      <Text position={[0, -1.16, 0.06]} fontSize={0.075} color="#F0EAE1" fillOpacity={0.68} letterSpacing={0.18} anchorX="center">
        DATA ANALYTICS · BI
      </Text>

      {/* Back Face */}
      <group rotation={[0, Math.PI, 0]} position={[0, 0, -0.052]}>
        <mesh position={[0, 0, 0.001]}>
          <planeGeometry args={[2.3, 3.6]} />
          <meshStandardMaterial color="#400E0E" metalness={0.25} roughness={0.65} />
        </mesh>

        <Text position={[0, 1.18, 0.01]} fontSize={0.15} color="#F0EAE1" letterSpacing={0.16} anchorX="center">
          CORE SKILLS
        </Text>

        <Text
          position={[0, 0.08, 0.01]}
          fontSize={0.105}
          color="#F0EAE1"
          fillOpacity={0.9}
          lineHeight={1.9}
          textAlign="center"
          maxWidth={2.0}
          anchorX="center"
        >
          {"SQL · TABLEAU · POWER BI\nLOOKER STUDIO · EXCEL\nUI/UX DESIGN\nPROJECT MANAGEMENT"}
        </Text>

        <Text position={[0, -1.28, 0.01]} fontSize={0.07} color="#F0EAE1" fillOpacity={0.55} anchorX="center">
          © Firnanda Amalia
        </Text>
      </group>
    </Float>
  );
}

function FallbackFlipCard({ photoUrl, isEnglish }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="relative w-[270px] h-[390px] cursor-pointer text-left focus-visible:outline-[#F0EAE1]"
      style={{ perspective: "1200px" }}
      aria-label={isEnglish ? "Flip ID card" : "Balik kartu ID"}
    >
      <div
        className="w-full h-full relative transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-[22px] overflow-hidden bg-[#1A0F0A] border border-[#F0EAE1]/22 p-4 flex flex-col justify-between shadow-2xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative w-full h-[270px] rounded-xl overflow-hidden border border-[#F0EAE1]/10">
            <Image
              src={photoUrl}
              alt="Firnanda Amalia"
              fill
              sizes="260px"
              className="object-cover object-top"
            />
          </div>
          <div className="text-center pt-3">
            <p className="font-display text-xl text-[#F0EAE1] tracking-tight">
              Firnanda Amalia
            </p>
            <p className="font-mono-editorial text-[9px] uppercase tracking-[0.26em] text-[#F0EAE1]/60 mt-1">
              Data Analytics · BI
            </p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-[22px] bg-[#400E0E] border border-[#F0EAE1]/22 p-6 flex flex-col items-center justify-between text-center shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="font-mono-editorial text-[10px] uppercase tracking-[0.3em] text-[#F0EAE1]/65">
            Core Skills
          </span>
          <p className="font-mono-editorial text-xs leading-8 text-[#F0EAE1]/90 uppercase tracking-[0.14em]">
            SQL · Tableau · Power BI
            <br />
            Looker Studio · Excel
            <br />
            UI/UX Design
            <br />
            Project Management
          </p>
          <span className="font-mono-editorial text-[9px] text-[#F0EAE1]/55">
            © Firnanda Amalia
          </span>
        </div>
      </div>
    </button>
  );
}

export default function LanyardCanvas({
  photoUrl = "/optimized/img/cantik.webp",
  isEnglish = false,
}) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const webglSupported = useWebGLSupport();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show3D = webglSupported && !reducedMotion && inView;

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center relative"
    >
      {show3D ? (
        <WebGLErrorBoundary
          fallback={<FallbackFlipCard photoUrl={photoUrl} isEnglish={isEnglish} />}
        >
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 9.2], fov: 35 }}
            gl={{ stencil: true, antialias: true, alpha: true, powerPreference: "low-power" }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.75} color="#F0EAE1" />
            <pointLight position={[5, 6, 5]} intensity={2.2} color="#F0EAE1" />
            <pointLight position={[-5, -4, 3]} intensity={0.9} color="#400E0E" />
            <Suspense fallback={null}>
              <Center>
                <HologramCard photoUrl={photoUrl} />
                <OrbitGlobe />
              </Center>
              <ContactShadows
                position={[0, -3.9, 0]}
                opacity={0.35}
                scale={12}
                blur={2.8}
                color="#1A0F0A"
              />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <FallbackFlipCard photoUrl={photoUrl} isEnglish={isEnglish} />
      )}
    </div>
  );
}
