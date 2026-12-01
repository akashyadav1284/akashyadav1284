"use client";

import { useEffect, useRef, useState } from "react";

export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const pos = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    document.body.classList.add("custom-cursor-active");

    let rafId = 0;
    const enableRaf = requestAnimationFrame(() => setEnabled(true));

    const onMouseMove = (e: MouseEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;

      const el = (e.target as HTMLElement | null)?.closest("[data-magnetic]") as HTMLElement | null;
      if (el) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        targetX = e.clientX + (cx - e.clientX) * 0.28;
        targetY = e.clientY + (cy - e.clientY) * 0.28;
        setHovered(true);
        setLabel(el.getAttribute("data-cursor-label"));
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
      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
      }
    };

    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.16;
      ring.current.y += (pos.current.y - ring.current.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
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
        className="pointer-events-none fixed left-0 top-0 z-10 h-[520px] w-[520px] rounded-full opacity-55 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(198,165,107,0.07) 0%, rgba(191,193,195,0.03) 35%, transparent 70%)",
        }}
      />

      {/* Interpolated outer titanium reticle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] -ml-5 -mt-5 flex h-10 w-10 items-center justify-center transition-all duration-200"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            hovered
              ? "h-12 w-12 border-[#C6A56B]/80 bg-[#C6A56B]/5"
              : "h-7 w-7 border-[#BFC1C3]/35"
          }`}
        >
          {label && (
            <span className="font-mono text-[8px] tracking-[0.2em] text-[#F4F4F4]">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Crisp center point */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#C6A56B]"
      />
    </>
  );
}
