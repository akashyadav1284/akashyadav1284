"use client";

import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

const PILLARS = [
  {
    index: "01",
    title: "SYSTEMS DEPTH",
    body: "Grounded in C++ algorithmic reasoning, deterministic data structures, and clean service boundaries.",
  },
  {
    index: "02",
    title: "APPLIED INTELLIGENCE",
    body: "Engineering reproducible ML pipelines—from isolation forests and drift testing to LLM-assisted workflows.",
  },
  {
    index: "03",
    title: "PHYSICAL TELEMETRY",
    body: "Bridging ESP32 hardware sensors with asynchronous FastAPI backends and real-time analytics surfaces.",
  },
];

export default function AboutSection() {
  return (
    <section id="identity" className="relative z-10 border-t border-[#161618] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#C6A56B]">
              <GlitchText text="01 // ARCHITECTURAL IDENTITY" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F4F4] md:text-5xl">
              Engineering with precision, restraint, and structural depth.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed tracking-wider text-[#777B80]">
            B.TECH COMPUTER SCIENCE &amp; ENGINEERING (AI &amp; ML) · LOVELY PROFESSIONAL UNIVERSITY · CGPA 8.11
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Monolith */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <ObsidianSurface className="h-full" chamfer="lg">
              <div className="flex h-full flex-col justify-between p-8 md:p-10">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#777B80]">
                    ENGINEERING PHILOSOPHY
                  </span>
                  <p className="mt-6 text-lg leading-relaxed text-[#BFC1C3] md:text-xl">
                    Software should behave like machined hardware: predictable under load, minimal
                    in surface noise, and deliberate in every interaction.
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-[#777B80] md:text-base">
                    I build across the complete stack—from C++ problem solving and ESP32 sensor
                    firmware to TypeScript/Next.js interfaces and Python/FastAPI machine learning
                    services. Every system is designed for clarity, observability, and measurable
                    execution.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#1D1D1F] pt-6 sm:grid-cols-3">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#777B80]">DISCIPLINE</div>
                    <div className="mt-1 text-sm font-medium text-[#F4F4F4]">CSE (AI &amp; ML)</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#777B80]">BASE</div>
                    <div className="mt-1 text-sm font-medium text-[#F4F4F4]">India</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#777B80]">FOCUS</div>
                    <div className="mt-1 text-sm font-medium text-[#C6A56B]">Full Stack · AI · IoT</div>
                  </div>
                </div>
              </div>
            </ObsidianSurface>
          </motion.div>

          {/* 3 Structural Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <ObsidianSurface tilt chamfer="md">
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.24em] text-[#C6A56B]">
                        PILLAR // {pillar.index}
                      </span>
                      <span className="h-px w-10 bg-[#262628]" />
                    </div>
                    <h3 className="mt-3 text-base font-semibold tracking-[0.12em] text-[#F4F4F4]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#777B80]">{pillar.body}</p>
                  </div>
                </ObsidianSurface>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
