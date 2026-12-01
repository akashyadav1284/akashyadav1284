"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TECH_MODULES, type TechItem } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

const SHORT_NAMES: Record<string, string> = {
  core: "CORE",
  fullstack: "FULL STACK",
  ai: "AI / ML",
  cloud: "CLOUD",
  iot: "EDGE IOT",
};

export default function TechArchitecture() {
  const [activeSystemId, setActiveSystemId] = useState(TECH_MODULES[0].id);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  const activeSystem =
    TECH_MODULES.find((m) => m.id === activeSystemId) || TECH_MODULES[0];

  const handleSelectSystem = (id: string) => {
    setActiveSystemId(id);
    setSelectedTech(null);
  };

  return (
    <section id="architecture" className="relative z-10 border-t border-[#191919] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#B99A63]">
              <GlitchText text="02 // TECHNICAL ARCHITECTURE" />
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#EEEEEE] md:text-6xl">
              FIVE SYSTEMS
            </h2>
          </div>
          <span className="font-mono text-xs tracking-[0.22em] text-[#77797D]">
            SELECT SYSTEM · CLICK NODE FOR USAGE
          </span>
        </div>

        {/* Minimal Large-Typography System Tabs */}
        <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_MODULES.map((mod, idx) => {
            const active = mod.id === activeSystemId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectSystem(mod.id)}
                data-magnetic
                data-cursor-label={`0${idx + 1}`}
                className={`chamfer-sm border px-5 py-5 text-left transition-all duration-300 ${
                  active
                    ? "border-[#B99A63] bg-[#101010] shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
                    : "border-[#191919] bg-[#080808] hover:border-[#333333]"
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.24em] text-[#B99A63]">
                  0{idx + 1}
                </div>
                <div className="mt-2 text-xl font-bold tracking-wider text-[#EEEEEE]">
                  {SHORT_NAMES[mod.id] || mod.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimal High-Impact 3D Logo Tiles */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeSystem.items.map((item) => {
            const isSelected = selectedTech?.name === item.name;
            const dimmed = hoveredTech !== null && hoveredTech !== item.name;

            return (
              <motion.div
                key={item.name}
                layout
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                onMouseEnter={() => setHoveredTech(item.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className={`transition-opacity duration-300 ${
                  dimmed ? "opacity-40" : "opacity-100"
                }`}
              >
                <ObsidianSurface
                  tilt
                  chamfer="md"
                  onClick={() => setSelectedTech(isSelected ? null : item)}
                  className={`cursor-pointer ${
                    isSelected ? "ring-1 ring-[#B99A63]" : ""
                  }`}
                >
                  <div
                    data-magnetic
                    data-cursor-label="NODE"
                    className="flex items-center justify-between p-7"
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#262626] bg-[#030303] p-2.5">
                        <img
                          src={item.logo}
                          alt={item.name}
                          className="h-7 w-7 object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold tracking-wide text-[#EEEEEE]">
                          {item.name}
                        </h3>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#B99A63]">
                          {item.projects.length} PROJECTS
                        </p>
                      </div>
                    </div>
                  </div>
                </ObsidianSurface>
              </motion.div>
            );
          })}
        </div>

        {/* Click-Revealed Minimal Project Usage Bar */}
        <AnimatePresence>
          {selectedTech && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <ObsidianSurface chamfer="sm" tilt={false}>
                <div className="flex flex-wrap items-center justify-between gap-4 px-7 py-5">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#B99A63]">
                      {selectedTech.name.toUpperCase()}
                    </span>
                    <p className="mt-1 text-sm text-[#B9B9B9]">{selectedTech.role}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTech.projects.map((p) => (
                      <span
                        key={p}
                        className="chamfer-sm border border-[#282828] bg-[#101010] px-3 py-1 font-mono text-[11px] text-[#EEEEEE]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </ObsidianSurface>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
