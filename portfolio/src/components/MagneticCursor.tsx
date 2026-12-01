"use client";

import { useEffect, useRef, useState } from "react";

export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const pos = useRef({ x: -240, y: -240 });
  const ring = useRef({ x: -240, y: -240 });
  const spot = useRef({ x: -240, y: -240 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    document.body.classList.add("custom-cursor-active");
    const enableRaf = requestAnimationFrame(() => setEnabled(true));

    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;

      const magneticEl = (e.target as HTMLElement | null)?.closest("[data-magnetic]") as HTMLElement | null;
      if (magneticEl) {
        const rect = magneticEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        targetX = e.clientX + (cx - e.clientX) * 0.3;
        targetY = e.clientY + (cy - e.clientY) * 0.3;
        setHovered(true);
        setLabel(magneticEl.getAttribute("data-cursor-label"));
      } else {
        const interactive = (e.target as HTMLElement | null)?.closest("a, button, [role='button']");
        setHovered(Boolean(interactive));
        setLabel(null);
      }

      pos.current.x = targetX;
      pos.current.y = targetY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
    };

    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.14;
      ring.current.y += (pos.current.y - ring.current.y) * 0.14;
      spot.current.x += (pos.current.x - spot.current.x) * 0.09;
      spot.current.y += (pos.current.y - spot.current.y) * 0.09;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }
      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${spot.current.x - 280}px, ${spot.current.y - 280}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(enableRaf);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Cursor-following ambient spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-10 h-[560px] w-[560px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(185,154,99,0.08) 0%, rgba(185,185,185,0.03) 38%, transparent 70%)",
        }}
      />

      {/* Interpolated Precision Reticle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] -ml-6 -mt-6 flex h-12 w-12 items-center justify-center"
      >
        <div
          className={`flex items-center justify-center border transition-all duration-200 ${
            hovered
              ? "h-12 w-12 rotate-45 border-[#B99A63] bg-[#B99A63]/10"
              : "h-7 w-7 rounded-full border-[#B9B9B9]/40"
          }`}
        >
          {label && (
            <span className="-rotate-45 font-mono text-[8px] font-medium tracking-[0.18em] text-[#EEEEEE]">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Center Precision Point */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#B99A63]"
      />
    </>
  );
}
