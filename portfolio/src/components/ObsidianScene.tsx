"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function ObsidianMonolith() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.14;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        pointer.current.y * 0.25 + scrollProgress.current * 1.4,
        0.04
      );
      coreRef.current.rotation.z = THREE.MathUtils.lerp(
        coreRef.current.rotation.z,
        pointer.current.x * -0.2,
        0.04
      );
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.08;
      ringOneRef.current.rotation.x = 1.15 + scrollProgress.current * 0.5;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.y -= delta * 0.06;
      ringTwoRef.current.rotation.z = -0.65 - scrollProgress.current * 0.4;
    }
  });

  return (
    <group position={[0, 0, -1]}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.35}>
        {/* Faceted Obsidian Core */}
        <mesh ref={coreRef} scale={1.7}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#0B0B0C"
            metalness={0.92}
            roughness={0.18}
            flatShading
          />
        </mesh>

        {/* Titanium Precision Orbital Ring */}
        <mesh ref={ringOneRef} scale={2.55}>
          <torusGeometry args={[1, 0.008, 16, 120]} />
          <meshStandardMaterial color="#BFC1C3" metalness={0.95} roughness={0.22} />
        </mesh>

        {/* Champagne Gold Hairline Ring */}
        <mesh ref={ringTwoRef} scale={3.1}>
          <torusGeometry args={[1, 0.006, 16, 120]} />
          <meshStandardMaterial color="#C6A56B" metalness={0.9} roughness={0.25} />
        </mesh>
      </Float>
    </group>
  );
}

export default function ObsidianScene() {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let raf = 0;
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (gl) {
        raf = requestAnimationFrame(() => setCanRenderWebGL(true));
      }
    } catch {
      raf = requestAnimationFrame(() => setCanRenderWebGL(false));
    }
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!canRenderWebGL) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 architectural-grid opacity-80"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-65">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 6, 4]} intensity={1.8} color="#F4F4F4" />
        <directionalLight position={[-6, -4, 3]} intensity={0.9} color="#C6A56B" />
        <pointLight position={[0, 3, 2]} intensity={0.7} color="#BFC1C3" />
        <ObsidianMonolith />
      </Canvas>
    </div>
  );
}
