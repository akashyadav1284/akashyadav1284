"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function DimensionalStructure() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const pointer = useRef({ x: 0, y: 0 });
  const scrollRatio = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRatio.current = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const s = scrollRatio.current;
    // Camera depth travel on scroll
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6.2 - s * 1.4, 0.05);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointer.current.x * 0.35, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -pointer.current.y * 0.25, 0.04);
    state.camera.lookAt(0, 0, -1);

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, pointer.current.x * 4.5, 0.08);
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, -pointer.current.y * 3.5, 0.08);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.12;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, s * 1.6 + pointer.current.y * 0.2, 0.05);
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.08;
      wireRef.current.rotation.z = s * 0.9;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.07;
      ringARef.current.rotation.x = 1.1 + s * 0.6;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.05;
      ringBRef.current.rotation.z = -0.6 - s * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -1.2]}>
      <pointLight ref={lightRef} position={[2, 2, 3]} intensity={2.4} color="#B99A63" distance={12} />

      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.28}>
        {/* Primary Faceted Black Matter Core */}
        <mesh ref={coreRef} scale={1.55} castShadow receiveShadow>
          <octahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#080808"
            metalness={0.96}
            roughness={0.16}
            flatShading
          />
        </mesh>

        {/* Precision Titanium Wireframe Cage */}
        <mesh ref={wireRef} scale={1.95}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#B9B9B9"
            metalness={0.9}
            roughness={0.25}
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>

        {/* Machined Titanium Ring */}
        <mesh ref={ringARef} scale={2.65}>
          <torusGeometry args={[1, 0.007, 16, 128]} />
          <meshStandardMaterial color="#B9B9B9" metalness={0.95} roughness={0.2} />
        </mesh>

        {/* Champagne Metallic Ring */}
        <mesh ref={ringBRef} scale={3.2}>
          <torusGeometry args={[1, 0.005, 16, 128]} />
          <meshStandardMaterial color="#B99A63" metalness={0.92} roughness={0.22} />
        </mesh>
      </Float>

      {/* Peripheral Depth-Parallax Architectural Shards */}
      <mesh position={[-3.4, 1.4, -2.5]} rotation={[0.4, 0.8, 0.2]}>
        <boxGeometry args={[0.35, 1.4, 0.06]} />
        <meshStandardMaterial color="#101010" metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh position={[3.6, -1.3, -2.2]} rotation={[-0.3, -0.7, 0.4]}>
        <boxGeometry args={[0.3, 1.2, 0.06]} />
        <meshStandardMaterial color="#191919" metalness={0.92} roughness={0.24} />
      </mesh>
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
        className="pointer-events-none fixed inset-0 z-0 bm-grid opacity-80"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-75">
      <Canvas
        dpr={[1, 1.5]}
        shadows
        camera={{ position: [0, 0, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.22} />
        <directionalLight position={[6, 7, 5]} intensity={2.1} color="#EEEEEE" castShadow />
        <directionalLight position={[-6, -4, 3]} intensity={0.95} color="#B99A63" />
        <DimensionalStructure />
      </Canvas>
    </div>
  );
}
