"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface GlitchTextProps {
  text: string;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//_#%";

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(text);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let step = 0;
    const totalSteps = 14;

    const raf = requestAnimationFrame(() => setPulse(true));
    const interval = setInterval(() => {
      step += 1;
      const progress = step / totalSteps;
      const lockedCount = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < lockedCount) return ch;
          return CHARS[(idx * 7 + step * 3) % CHARS.length];
        })
        .join("");

      setDisplay(scrambled);

      if (step >= totalSteps) {
        clearInterval(interval);
        setDisplay(text);
        setTimeout(() => setPulse(false), 260);
      }
    }, 36);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, [inView, text]);

  return (
    <span ref={ref} className={`${pulse ? "glitch-pulse inline-block" : "inline-block"} ${className}`}>
      {display}
    </span>
  );
}
