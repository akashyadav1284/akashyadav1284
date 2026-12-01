"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const GRID = 12; // 12x12 = 144 pixel cells

export default function PixelPrintPortrait() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const [printRow, setPrintRow] = useState(-1);
  const [done, setDone] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    let raf = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => {
        setPrintRow(GRID + 2);
        setDone(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const startDelay = setTimeout(() => {
      let row = 0;
      intervalId = setInterval(() => {
        setPrintRow(row);
        row += 1;
        if (row > GRID + 2) {
          if (intervalId) clearInterval(intervalId);
          setDone(true);
        }
      }, 190);
    }, runId === 0 ? 550 : 200);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [runId]);

  const runPrintSequence = () => {
    setDone(false);
    setPrintRow(-1);
    setRunId((r) => r + 1);
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setTilt({
      rx: ((py - 50) / 50) * -7,
      ry: ((px - 50) / 50) * 7,
      mx: px,
      my: py,
      active: true,
    });
  };

  const progressPct = Math.min(100, Math.max(0, Math.round(((printRow + 1) / (GRID + 2)) * 100)));

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt((p) => ({ ...p, rx: 0, ry: 0, active: false }))}
      data-magnetic
      data-cursor-label={done ? "PORTRAIT" : "PRINTING"}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
          tilt.active ? "14px" : "0px"
        })`,
        transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="relative mx-auto w-full max-w-[360px]"
    >
      {/* 3D Layered Depth Backplanes */}
      <div
        aria-hidden="true"
        className="chamfer-lg absolute -inset-3 translate-x-3 translate-y-3 border border-[#B99A63]/30 bg-[#080808]"
      />
      <div
        aria-hidden="true"
        className="chamfer-lg absolute -inset-1.5 translate-x-1.5 translate-y-1.5 border border-[#2B2B2B] bg-[#050505]"
      />

      {/* Outer Chamfered Titanium Bevel */}
      <div className="chamfer-lg relative bg-gradient-to-br from-[#B9B9B9]/45 via-[#191919] to-[#B99A63]/55 p-[1.5px] shadow-[0_36px_95px_rgba(0,0,0,0.95)]">
        <div className="chamfer-lg relative overflow-hidden bg-[#080808] p-3.5">
          {/* Top Chamfered Specular Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#EEEEEE]/35 to-transparent"
          />

          {/* Portrait Box with Pixel Printing Overlay */}
          <div className="chamfer-md relative aspect-square w-full overflow-hidden border border-[#1E1E1E] bg-[#030303]">
            {/* Untouched Original Photograph */}
            <img
              src="/images/akash-profile.jpg"
              alt="Akash Yadav"
              className="h-full w-full object-cover object-center"
            />

            {/* Pixel-Printing Matrix Overlay (dissolves row-by-row over ~2.6s) */}
            {!done && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid"
                style={{
                  gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${GRID}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: GRID * GRID }).map((_, idx) => {
                  const row = Math.floor(idx / GRID);
                  const col = idx % GRID;
                  const threshold = row + (col % 3) * 0.4;
                  const revealed = printRow > threshold + 1.1;
                  const printing = !revealed && printRow >= threshold - 0.3;

                  return (
                    <div
                      key={idx}
                      className="transition-all duration-300"
                      style={{
                        opacity: revealed ? 0 : 1,
                        backgroundColor: printing
                          ? "rgba(185, 154, 99, 0.72)"
                          : (row + col) % 2 === 0
                          ? "#050505"
                          : "#0D0D0E",
                        boxShadow: printing ? "inset 0 0 6px rgba(238,238,238,0.45)" : "none",
                      }}
                    />
                  );
                })}
              </div>
            )}

            {/* Moving Champagne Laser Print-Head Line */}
            {!done && printRow >= 0 && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#B99A63] to-transparent shadow-[0_0_16px_rgba(185,154,99,0.9)]"
                style={{
                  top: `${Math.min(100, ((printRow + 1) / (GRID + 1)) * 100)}%`,
                }}
              />
            )}

            {/* Cursor-Following Glassmorphic Tile Shine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(238,238,238,0.14), rgba(185,154,99,0.08) 40%, transparent 70%)`,
              }}
            />
          </div>

          {/* Minimal Footer Bar with Reprint Micro-Interaction */}
          <div className="mt-3 flex items-center justify-between border-t border-[#191919] pt-2.5 font-mono text-[10px] tracking-[0.2em]">
            <span className="text-[#B9B9B9]">
              {done ? "OPTICAL MATRIX // LOCKED" : `PRINTING MATRIX // ${progressPct}%`}
            </span>
            <button
              type="button"
              onClick={runPrintSequence}
              className="text-[#B99A63] transition-colors hover:text-[#EEEEEE]"
            >
              {done ? "REPRINT ↻" : "SYNC..."}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
