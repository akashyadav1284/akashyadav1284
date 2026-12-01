"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Layers, X } from "lucide-react";
import { TECH_MODULES, type TechModule } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

export default function TechArchitecture() {
  const [selectedModule, setSelectedModule] = useState<TechModule>(TECH_MODULES[0]);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModule = (mod: TechModule) => {
    setSelectedModule(mod);
    setModalOpen(true);
  };

  return (
    <section id="architecture" className="relative z-10 border-t border-[#161618] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#C6A56B]">
              <GlitchText text="02 // 3D TECHNICAL ARCHITECTURE" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F4F4] md:text-5xl">
              Independent Engineering Systems
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777B80]">
            Hover any architectural module for surface depth, or select a module to inspect verified
            stack specifications and repository usage.
          </p>
        </div>

        {/* 5 Modular 3D Systems */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TECH_MODULES.map((mod, idx) => {
            const isActive = selectedModule.id === mod.id && modalOpen;
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={idx >= 3 ? "lg:col-span-1" : ""}
              >
                <ObsidianSurface
                  tilt
                  chamfer="md"
                  className={`h-full cursor-pointer ${
                    isActive ? "ring-1 ring-[#C6A56B]/70" : ""
                  }`}
                  onClick={() => handleOpenModule(mod)}
                >
                  <div
                    data-magnetic
                    data-cursor-label="INSPECT"
                    className="flex h-full flex-col justify-between p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.24em] text-[#C6A56B]">
                          {mod.code}
                        </span>
                        <Layers className="h-4 w-4 text-[#777B80] transition-colors group-hover:text-[#C6A56B]" />
                      </div>

                      <h3 className="mt-4 text-lg font-semibold tracking-[0.12em] text-[#F4F4F4]">
                        {mod.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-[#777B80]">
                        {mod.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#BFC1C3]/80">{mod.summary}</p>
                    </div>

                    {/* Official Tech Logos Progressive Strip */}
                    <div className="mt-7 border-t border-[#1D1D1F] pt-5">
                      <div className="flex flex-wrap items-center gap-3">
                        {mod.items.map((item) => (
                          <div
                            key={item.name}
                            title={item.name}
                            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#222224] bg-[#070708] p-1.5 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#C6A56B]/40"
                          >
                            <img
                              src={item.logo}
                              alt={item.name}
                              className="h-5 w-5 object-contain grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#777B80] transition-colors group-hover:text-[#F4F4F4]">
                        <span>{mod.items.length} COMPONENTS VERIFIED</span>
                        <span className="inline-flex items-center gap-1 text-[#C6A56B]">
                          SPECIFICATIONS <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </ObsidianSurface>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Expanded Technology Panel */}
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <ObsidianSurface chamfer="lg">
                <div className="p-8 md:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E1E20] pb-6">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.26em] text-[#C6A56B]">
                        {`${selectedModule.code} // EXPANDED SPECIFICATION`}
                      </span>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[0.08em] text-[#F4F4F4]">
                        {selectedModule.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label="Close specification panel"
                      className="chamfer-sm inline-flex items-center gap-2 border border-[#2A2A2D] bg-[#0D0D0E] px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#BFC1C3] hover:border-[#C6A56B] hover:text-[#F4F4F4]"
                    >
                      <span>CLOSE</span>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {selectedModule.items.map((item) => (
                      <div
                        key={item.name}
                        className="chamfer-sm border border-[#1E1E20] bg-[#070708] p-5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#252528] bg-[#0D0D0F] p-1.5">
                            <img
                              src={item.logo}
                              alt={item.name}
                              className="h-5 w-5 object-contain"
                            />
                          </div>
                          <h4 className="text-sm font-semibold tracking-wide text-[#F4F4F4]">
                            {item.name}
                          </h4>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-[#777B80]">{item.role}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.projects.map((proj) => (
                            <span
                              key={proj}
                              className="border border-[#262628] bg-[#101012] px-2 py-0.5 font-mono text-[10px] text-[#BFC1C3]"
                            >
                              {proj}
                            </span>
                          ))}
                        </div>
                      </div>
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
