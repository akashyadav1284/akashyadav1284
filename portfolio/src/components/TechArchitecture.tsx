"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TECH_MODULES, type TechItem } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

export default function TechArchitecture() {
  const [activeSystemId, setActiveSystemId] = useState(TECH_MODULES[0].id);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<TechItem>(TECH_MODULES[0].items[0]);

  const activeSystem =
    TECH_MODULES.find((m) => m.id === activeSystemId) || TECH_MODULES[0];

  const handleSelectSystem = (id: string) => {
    setActiveSystemId(id);
    const mod = TECH_MODULES.find((m) => m.id === id);
    if (mod && mod.items.length > 0) {
      setSelectedTech(mod.items[0]);
    }
  };

  return (
    <section id="architecture" className="relative z-10 border-t border-[#191919] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#B99A63]">
              <GlitchText text="02 // 3D TECHNOLOGY ARCHITECTURE" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#EEEEEE] md:text-5xl">
              Five Core Engineering Systems
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#77797D]">
            Select an engineering system below. Hover any node for reflective elevation, or click to
            inspect verified repository applications.
          </p>
        </div>

        {/* 5 System Selector Rails */}
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_MODULES.map((mod) => {
            const active = mod.id === activeSystemId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectSystem(mod.id)}
                data-magnetic
                data-cursor-label="SYS"
                className={`chamfer-sm border px-4 py-4 text-left transition-all duration-300 ${
                  active
                    ? "border-[#B99A63] bg-[#101010] shadow-[0_12px_30px_rgba(0,0,0,0.7)]"
                    : "border-[#191919] bg-[#080808] hover:border-[#2E2E2E]"
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.22em] text-[#B99A63]">
                  {mod.code}
                </div>
                <div className="mt-1.5 text-xs font-semibold tracking-[0.12em] text-[#EEEEEE]">
                  {mod.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active 3D Architectural System Stage */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive 3D Tech Nodes */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {activeSystem.items.map((item) => {
                const isSelected = selectedTech.name === item.name;
                const dimmed = hoveredTech !== null && hoveredTech !== item.name;

                return (
                  <motion.div
                    key={item.name}
                    layout
                    whileHover={{ y: -7, scale: 1.015 }}
                    transition={{ duration: 0.25 }}
                    onMouseEnter={() => setHoveredTech(item.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    className={`transition-opacity duration-300 ${
                      dimmed ? "opacity-45" : "opacity-100"
                    }`}
                  >
                    <ObsidianSurface
                      tilt
                      chamfer="md"
                      onClick={() => setSelectedTech(item)}
                      className={`cursor-pointer ${
                        isSelected ? "ring-1 ring-[#B99A63]/75" : ""
                      }`}
                    >
                      <div
                        data-magnetic
                        data-cursor-label="NODE"
                        className="flex flex-col justify-between p-6"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex h-11 w-11 items-center justify-center border border-[#242424] bg-[#030303] p-2">
                            <img
                              src={item.logo}
                              alt={item.name}
                              className="h-6 w-6 object-contain"
                            />
                          </div>
                          <span className="font-mono text-[10px] tracking-[0.2em] text-[#B99A63]">
                            {item.projects.length} PROJECTS
                          </span>
                        </div>

                        <h3 className="mt-5 text-base font-semibold tracking-wide text-[#EEEEEE]">
                          {item.name}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#77797D]">
                          {item.role}
                        </p>
                      </div>
                    </ObsidianSurface>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Inspection Compartment */}
          <div className="lg:col-span-5">
            <ObsidianSurface chamfer="lg" tilt={false} className="h-full">
              <div className="flex h-full flex-col justify-between p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedTech.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="font-mono text-[10px] tracking-[0.24em] text-[#B99A63]">
                      {`${activeSystem.code} // COMPONENT SPECIFICATION`}
                    </div>

                    <div className="mt-5 flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center border border-[#282828] bg-[#030303] p-2.5">
                        <img
                          src={selectedTech.logo}
                          alt={selectedTech.name}
                          className="h-8 w-8 object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-[#EEEEEE]">
                          {selectedTech.name}
                        </h3>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#77797D]">
                          {activeSystem.title}
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-sm leading-relaxed text-[#B9B9B9]">
                      {selectedTech.role}
                    </p>

                    <div className="mt-8 border-t border-[#191919] pt-6">
                      <div className="font-mono text-[10px] tracking-[0.22em] text-[#77797D]">
                        VERIFIED PROJECT USAGE
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedTech.projects.map((proj) => (
                          <span
                            key={proj}
                            className="chamfer-sm border border-[#262626] bg-[#101010] px-3 py-1.5 font-mono text-xs text-[#EEEEEE]"
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 border-t border-[#191919] pt-5 font-mono text-[11px] leading-relaxed text-[#77797D]">
                  {activeSystem.summary}
                </div>
              </div>
            </ObsidianSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
