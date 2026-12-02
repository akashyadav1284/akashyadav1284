"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

const SATELLITES = [
  { angle: 0, radius: 1.95, color: "#3178C6" },
  { angle: Math.PI / 3, radius: 1.95, color: "#FFD43B" },
  { angle: (2 * Math.PI) / 3, radius: 1.95, color: "#EE4C2C" },
  { angle: Math.PI, radius: 1.95, color: "#00599C" },
  { angle: (4 * Math.PI) / 3, radius: 1.95, color: "#00979D" },
  { angle: (5 * Math.PI) / 3, radius: 1.95, color: "#61DAFB" },
];

function GyroSingularity({
  pointer,
  boost,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  boost: number;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satGroupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const speed = 1 + boost * 1.4;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45 * speed;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        pointer.current.y * 0.65,
        0.08
      );
      coreRef.current.rotation.z = THREE.MathUtils.lerp(
        coreRef.current.rotation.z,
        -pointer.current.x * 0.65,
        0.08
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35 * speed;
      ring1Ref.current.rotation.x = 1.05 + pointer.current.y * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.42 * speed;
      ring2Ref.current.rotation.x = -0.85 + pointer.current.x * 0.35;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.55 * speed;
      ring3Ref.current.rotation.z += delta * 0.25 * speed;
    }
    if (satGroupRef.current) {
      satGroupRef.current.rotation.z += delta * 0.3 * speed;
      satGroupRef.current.rotation.x = 0.45 + pointer.current.y * 0.25;
      satGroupRef.current.rotation.y = pointer.current.x * 0.25;
    }
    if (pulseRef.current) {
      const s = 1 + ((state.clock.elapsedTime * 0.6) % 1) * 0.85;
      pulseRef.current.scale.setScalar(s);
      const mat = pulseRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.5 - ((state.clock.elapsedTime * 0.6) % 1) * 0.5);
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.35}>
      {/* Faceted Black Matter Core */}
      <mesh ref={coreRef} scale={0.92}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#070708" metalness={0.96} roughness={0.12} flatShading />
      </mesh>

      {/* Expanding Champagne Shockwave */}
      <mesh ref={pulseRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 0.96, 64]} />
        <meshBasicMaterial color="#B99A63" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Gyroscope Ring 1 (Titanium) */}
      <mesh ref={ring1Ref} scale={1.45}>
        <torusGeometry args={[1, 0.016, 16, 96]} />
        <meshStandardMaterial color="#B9B9B9" metalness={0.95} roughness={0.18} />
      </mesh>

      {/* Gyroscope Ring 2 (Champagne Metallic) */}
      <mesh ref={ring2Ref} scale={1.72}>
        <torusGeometry args={[1, 0.014, 16, 96]} />
        <meshStandardMaterial color="#B99A63" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Gyroscope Ring 3 (Platinum Fine) */}
      <mesh ref={ring3Ref} scale={1.2}>
        <torusGeometry args={[1, 0.01, 16, 96]} />
        <meshStandardMaterial color="#EEEEEE" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* 6 Orbiting Official-Color Language Satellites */}
      <group ref={satGroupRef}>
        {SATELLITES.map((sat) => (
          <mesh
            key={sat.color}
            position={[
              Math.cos(sat.angle) * sat.radius,
              Math.sin(sat.angle) * sat.radius,
              0,
            ]}
          >
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color={sat.color}
              emissive={sat.color}
              emissiveIntensity={0.45}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function SingularityCore() {
  const pointer = useRef({ x: 0, y: 0 });
  const [overdrive, setOverdrive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
      onClick={() => setOverdrive((o) => !o)}
      data-magnetic
      data-cursor-label={overdrive ? "NORMAL" : "BOOST"}
      className="relative mx-auto w-full max-w-[400px] cursor-pointer"
    >
      {/* Layered Depth Backplane */}
      <div
        aria-hidden="true"
        className="chamfer-lg absolute -inset-3 translate-x-3 translate-y-3 border border-[#B99A63]/30 bg-[#080808]"
      />

      <div className="chamfer-lg relative bg-gradient-to-br from-[#B9B9B9]/45 via-[#191919] to-[#B99A63]/55 p-[1.5px] shadow-[0_36px_95px_rgba(0,0,0,0.95)]">
        <div className="chamfer-lg relative overflow-hidden bg-[#060607] p-3.5">
          <div className="chamfer-md relative aspect-square w-full overflow-hidden border border-[#1E1E1E] bg-[#030304]">
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 44 }}>
              <ambientLight intensity={0.35} />
              <directionalLight position={[4, 5, 4]} intensity={2.4} color="#EEEEEE" />
              <directionalLight position={[-4, -3, 3]} intensity={1.4} color="#B99A63" />
              <pointLight position={[0, 0, 3]} intensity={1.2} color="#B99A63" />
              <GyroSingularity pointer={pointer} boost={overdrive ? 1 : 0} />
            </Canvas>

            {/* Subtle Radar Reticle Overlay */}
            <div className="pointer-events-none absolute top-3 left-4 font-mono text-[9px] tracking-[0.22em] text-[#B99A63]">
              {overdrive ? "SINGULARITY // OVERDRIVE" : "BLACK MATTER // 4D GYRO"}
            </div>
            <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[9px] tracking-[0.18em] text-[#77797D]">
              MOVE CURSOR · CLICK TO BOOST
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

