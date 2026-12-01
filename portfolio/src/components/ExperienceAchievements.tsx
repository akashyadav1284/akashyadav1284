"use client";

import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

export default function ExperienceAchievements() {
  return (
    <section id="achievements" className="relative z-10 border-t border-[#191919] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14">
          <p className="font-mono text-[11px] tracking-[0.3em] text-[#B99A63]">
            <GlitchText text="05 // VERIFIED HONORS & CREDENTIALS" />
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#EEEEEE] md:text-5xl">
            Academic &amp; Engineering Milestones
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <ObsidianSurface tilt chamfer="md" className="h-full">
                <div className="flex h-full flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em]">
                      <span className="text-[#77797D]">{item.code}</span>
                      <span className="text-[#B99A63]">{item.date}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#EEEEEE]">{item.title}</h3>
                    <p className="mt-1 font-mono text-[11px] text-[#77797D]">{item.issuer}</p>
                    <p className="mt-4 text-sm leading-relaxed text-[#B9B9B9]/90">{item.detail}</p>
                  </div>

                  <div className="mt-6 border-t border-[#191919] pt-4 font-mono text-xs tracking-[0.18em] text-[#B99A63]">
                    {item.metric}
                  </div>
                </div>
              </ObsidianSurface>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
