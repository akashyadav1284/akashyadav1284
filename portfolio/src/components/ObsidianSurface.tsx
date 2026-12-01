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
  tilt = false,
  chamfer = "md",
  onClick,
}: ObsidianSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const clipClass =
    chamfer === "sm" ? "chamfer-sm" : chamfer === "lg" ? "chamfer-lg" : "chamfer-card";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    const rx = tilt ? ((py - 50) / 50) * -4.5 : 0;
    const ry = tilt ? ((px - 50) / 50) * 4.5 : 0;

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
          ? `perspective(1100px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg)`
          : undefined,
        transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative bg-gradient-to-br from-[#2B2C2E] via-[#171717] to-[#231F18] p-[1px] ${clipClass} ${className}`}
    >
      {/* Machined inner obsidian body */}
      <div
        className={`relative h-full w-full overflow-hidden bg-gradient-to-b from-[#121212] via-[#0A0A0A] to-[#060606] ${clipClass}`}
      >
        {/* Cursor-following glassmorphic metallic sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, rgba(198,165,107,0.11), rgba(244,244,244,0.04) 40%, transparent 72%)`,
          }}
        />

        {/* Top machined bevel highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#BFC1C3]/25 to-transparent"
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
