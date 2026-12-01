"use client";

import { motion, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolioData";

const NAV_ITEMS = [
  { id: "identity", label: "01 IDENTITY" },
  { id: "architecture", label: "02 SYSTEMS" },
  { id: "projects", label: "03 WORK" },
  { id: "telemetry", label: "04 TELEMETRY" },
  { id: "achievements", label: "05 HONORS" },
  { id: "contact", label: "06 CONNECT" },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#1E1E1E]/80 bg-[#050505]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          data-magnetic
          data-cursor-label="TOP"
          className="flex items-center gap-3 text-xs font-medium tracking-[0.28em] text-[#F4F4F4]"
        >
          <span className="inline-block h-2 w-2 rotate-45 border border-[#C6A56B] bg-[#C6A56B]/80" />
          <span>AKASH // ARCH</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-magnetic
              className="font-mono text-[11px] tracking-[0.2em] text-[#777B80] transition-colors duration-200 hover:text-[#F4F4F4]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          data-magnetic
          data-cursor-label="GIT"
          className="chamfer-sm inline-flex items-center gap-2 border border-[#2C2C2E] bg-[#0E0E0F] px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#BFC1C3] transition-colors hover:border-[#C6A56B]/60 hover:text-[#F4F4F4]"
        >
          <span>GITHUB</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A56B]" />
        </a>
      </div>

      {/* Precision Scroll Hairline */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
        className="h-[1px] w-full bg-gradient-to-r from-[#806C4B] via-[#C6A56B] to-[#F4F4F4]"
      />
    </header>
  );
}
