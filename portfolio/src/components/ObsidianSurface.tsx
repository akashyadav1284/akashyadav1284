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

    const rx = tilt ? ((py - 50) / 50) * -6.5 : 0;
    const ry = tilt ? ((px - 50) / 50) * 6.5 : 0;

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
          ? `perspective(1100px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg) translateZ(${
              coords.active ? "12px" : "0px"
            })`
          : undefined,
        transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative bg-gradient-to-br from-[#3A3A3D] via-[#1B1B1D] to-[#3B301E] p-[1px] shadow-[0_26px_70px_rgba(0,0,0,0.9)] ${clipClass} ${className}`}
    >
      <div
        className={`relative h-full w-full overflow-hidden bg-gradient-to-b from-[#121213] via-[#080809] to-[#040404] ${clipClass}`}
      >
        {/* Enhanced Cursor-Following Glassmorphic Refraction & Tile Shine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, rgba(238,238,238,0.16), rgba(185,154,99,0.14) 36%, transparent 70%)`,
          }}
        />

        {/* Diagonal Specular Sheen Sweep on Card Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-22deg] bg-gradient-to-r from-transparent via-[#EEEEEE]/16 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
        />

        {/* Top Machined Bevel Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#B9B9B9]/40 to-transparent"
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
