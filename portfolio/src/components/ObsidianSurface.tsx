"use client";

import { useRef, useState } from "react";

interface ObsidianSurfaceProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  chamfer?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export default function ObsidianSurface({
  children,
  className = "",
  tilt = true,
  chamfer = "md",
  onClick,
}: ObsidianSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const clipClass =
    chamfer === "sm" ? "chamfer-sm" : chamfer === "lg" ? "chamfer-lg" : "chamfer-md";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    const rx = tilt ? ((py - 50) / 50) * -4.2 : 0;
    const ry = tilt ? ((px - 50) / 50) * 4.2 : 0;

    setCoords({ x: px, y: py, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: tilt
          ? `perspective(1200px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg) translateZ(${
              coords.active ? "6px" : "0px"
            })`
          : undefined,
        transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative bg-gradient-to-br from-[#2B2B2B] via-[#191919] to-[#292216] p-[1px] shadow-[0_24px_60px_rgba(0,0,0,0.85)] ${clipClass} ${className}`}
    >
      <div
        className={`relative h-full w-full overflow-hidden bg-gradient-to-b from-[#101010] via-[#080808] to-[#040404] ${clipClass}`}
      >
        {/* Cursor-following glassmorphic refraction & metallic shine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, rgba(185,154,99,0.13), rgba(238,238,238,0.05) 38%, transparent 72%)`,
          }}
        />

        {/* Traveling specular light streak on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#EEEEEE]/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
        />

        {/* Machined top metallic bevel edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#B9B9B9]/30 to-transparent"
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
