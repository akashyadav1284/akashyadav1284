"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Code2, Lock } from "lucide-react";
import { ENGINEERING_PROJECTS } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

export default function ProjectsShowcase() {
  const [expandedId, setExpandedId] = useState<string | null>(ENGINEERING_PROJECTS[0].id);

  return (
    <section id="projects" className="relative z-10 border-t border-[#161618] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#C6A56B]">
              <GlitchText text="03 // ENGINEERING CASE STUDIES" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F4F4] md:text-5xl">
              Selected Systems &amp; Architecture
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#777B80]">
            Real systems engineered across Edge IoT, Machine Learning, Security Operations, WebGL,
            and multi-portal logistics.
          </p>
        </div>

        <div className="space-y-8">
          {ENGINEERING_PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, delay: idx * 0.05 }}
              >
                <ObsidianSurface chamfer="lg" tilt={false}>
                  <div className="grid gap-8 p-7 md:p-10 lg:grid-cols-12">
                    {/* Left Visual Plane / Blueprint Surface */}
                    <div className="lg:col-span-5">
                      <div className="chamfer-card group/img relative aspect-[16/10] w-full overflow-hidden border border-[#242426] bg-[#070708]">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top opacity-80 grayscale-[35%] transition-all duration-700 group-hover/img:scale-105 group-hover/img:opacity-100 group-hover/img:grayscale-0"
                          />
                        ) : (
                          /* Architectural schematic fallback for repos without screenshots */
                          <div className="architectural-grid flex h-full w-full flex-col justify-between p-6">
                            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#777B80]">
                              <span>{project.code}</span>
                              <span className="text-[#C6A56B]">{project.year}</span>
                            </div>
                            <div className="my-auto">
                              <div className="h-px w-12 bg-[#C6A56B]/60" />
                              <div className="mt-3 font-mono text-xs tracking-[0.18em] text-[#BFC1C3]">
                                {project.category}
                              </div>
                              <div className="mt-2 text-xl font-semibold text-[#F4F4F4]">
                                {project.title}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.slice(0, 4).map((t) => (
                                <span
                                  key={t}
                                  className="border border-[#242426] bg-[#0D0D0E] px-2 py-0.5 font-mono text-[9px] text-[#777B80]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Metallic gradient vignette */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.22em] text-[#BFC1C3]">
                          {project.status}
                        </div>
                      </div>
                    </div>

                    {/* Right Editorial Case Study */}
                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono text-[10px] tracking-[0.24em] text-[#C6A56B]">
                            {`${project.code} // ${project.category}`}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.2em] text-[#777B80]">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F4F4F4] md:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#BFC1C3] md:text-base">
                          {project.description}
                        </p>

                        {/* Stack Pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="chamfer-sm border border-[#242426] bg-[#0D0D0F] px-3 py-1 font-mono text-[11px] text-[#BFC1C3]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Expandable Architecture Breakdown + Links */}
                      <div className="mt-6 border-t border-[#1D1D1F] pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(isExpanded ? null : project.id)
                            }
                            data-magnetic
                            data-cursor-label={isExpanded ? "HIDE" : "READ"}
                            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#BFC1C3] transition-colors hover:text-[#C6A56B]"
                          >
                            <span>{isExpanded ? "HIDE ARCHITECTURE" : "ARCHITECTURE & CONTRIBUTION"}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-300 ${
                                isExpanded ? "rotate-180 text-[#C6A56B]" : ""
                              }`}
                            />
                          </button>

                          <div className="flex flex-wrap items-center gap-3">
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-magnetic
                                data-cursor-label="CODE"
                                className="chamfer-sm inline-flex items-center gap-2 border border-[#2C2C2E] bg-[#0E0E0F] px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#BFC1C3] transition-colors hover:border-[#C6A56B]/60 hover:text-[#F4F4F4]"
                              >
                                <Code2 className="h-3.5 w-3.5 text-[#C6A56B]" />
                                <span>REPOSITORY</span>
                              </a>
                            ) : (
                              <span className="chamfer-sm inline-flex items-center gap-2 border border-[#222224] bg-[#09090A] px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-[#777B80]">
                                <Lock className="h-3 w-3" />
                                <span>PRIVATE REPO</span>
                              </span>
                            )}

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-magnetic
                                data-cursor-label="LIVE"
                                className="chamfer-sm inline-flex items-center gap-2 bg-[#F4F4F4] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.18em] text-[#050505] transition-colors hover:bg-[#C6A56B]"
                              >
                                <span>LIVE DEPLOYMENT</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-5 grid gap-5 border-t border-[#1A1A1C] pt-5 md:grid-cols-2">
                                <div>
                                  <div className="font-mono text-[10px] tracking-[0.22em] text-[#777B80]">
                                    MY CONTRIBUTION
                                  </div>
                                  <p className="mt-2 text-xs leading-relaxed text-[#BFC1C3]">
                                    {project.contribution}
                                  </p>
                                </div>
                                <div>
                                  <div className="font-mono text-[10px] tracking-[0.22em] text-[#777B80]">
                                    ARCHITECTURE HIGHLIGHTS
                                  </div>
                                  <ul className="mt-2 space-y-1.5 text-xs text-[#BFC1C3]">
                                    {project.highlights.map((item) => (
                                      <li key={item} className="flex items-start gap-2">
                                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#C6A56B]" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </ObsidianSurface>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
