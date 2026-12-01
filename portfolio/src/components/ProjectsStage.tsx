"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Layers, Lock } from "lucide-react";
import { ALL_REPOS_GRAVITY, ENGINEERING_PROJECTS, type EngineeringProject } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

function DomainArchitecturalVisual({ project }: { project: EngineeringProject }) {
  if (project.id === "ai-anomaly") {
    return (
      <div className="bm-grid relative flex h-full w-full flex-col justify-between bg-[#060606] p-6">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#B99A63]">
          <span>ARCHITECTURAL SCHEMATIC // TELEMETRY STREAM</span>
          <span>ESP32 → FASTAPI → ML</span>
        </div>
        <svg viewBox="0 0 600 220" className="my-auto w-full" fill="none">
          <line x1="20" y1="110" x2="580" y2="110" stroke="#191919" strokeWidth="1" />
          <line x1="20" y1="55" x2="580" y2="55" stroke="#191919" strokeDasharray="4 6" />
          <line x1="20" y1="165" x2="580" y2="165" stroke="#191919" strokeDasharray="4 6" />
          <path
            d="M 20 112 L 80 105 L 130 118 L 185 102 L 240 115 L 285 38 L 315 178 L 350 96 L 415 110 L 475 104 L 535 114 L 580 108"
            stroke="#B9B9B9"
            strokeWidth="1.6"
          />
          <circle cx="285" cy="38" r="5" fill="#B99A63" />
          <circle cx="285" cy="38" r="13" stroke="#B99A63" strokeOpacity="0.45" />
          <circle cx="315" cy="178" r="5" fill="#EEEEEE" />
          <text x="302" y="42" fill="#B99A63" fontSize="10" fontFamily="monospace">
            ANOMALY SPIKE DETECTED
          </text>
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-[#77797D]">
          <span>6 ML MODELS · CAUSAL PREPROCESSING</span>
          <span>DOCKER COMPOSE READY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bm-grid relative flex h-full w-full flex-col justify-between bg-[#060606] p-6">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#B99A63]">
        <span>SYSTEM TOPOLOGY // MULTI-PORTAL DISPATCH</span>
        <span>NODE.JS + SOCKET.IO</span>
      </div>
      <svg viewBox="0 0 600 220" className="my-auto w-full" fill="none">
        <line x1="120" y1="56" x2="300" y2="110" stroke="#303030" strokeWidth="1.2" />
        <line x1="120" y1="164" x2="300" y2="110" stroke="#303030" strokeWidth="1.2" />
        <line x1="480" y1="56" x2="300" y2="110" stroke="#B99A63" strokeOpacity="0.6" strokeWidth="1.2" />
        <line x1="480" y1="164" x2="300" y2="110" stroke="#B99A63" strokeOpacity="0.6" strokeWidth="1.2" />

        <polygon points="240,86 360,86 372,98 372,122 360,134 240,134 228,122 228,98" fill="#101010" stroke="#B99A63" />
        <text x="300" y="114" textAnchor="middle" fill="#EEEEEE" fontSize="11" fontFamily="monospace">
          CARGEX CORE API
        </text>

        {[
          { x: 40, y: 38, lbl: "USER PORTAL" },
          { x: 40, y: 146, lbl: "DRIVER APP" },
          { x: 410, y: 38, lbl: "AGENCY PORTAL" },
          { x: 410, y: 146, lbl: "ADMIN CONTROL" },
        ].map((node) => (
          <g key={node.lbl} transform={`translate(${node.x}, ${node.y})`}>
            <rect width="150" height="36" fill="#080808" stroke="#282828" />
            <text x="75" y="22" textAnchor="middle" fill="#B9B9B9" fontSize="10" fontFamily="monospace">
              {node.lbl}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex items-center justify-between font-mono text-[10px] text-[#77797D]">
        <span>MONGODB · FIREBASE · RAZORPAY</span>
        <span>PRIVATE ARCHITECTURE</span>
      </div>
    </div>
  );
}

export default function ProjectsStage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showArchitecture, setShowArchitecture] = useState(true);
  const [imgTilt, setImgTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const stageScale = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], [0.95, 1, 1, 0.96]);

  const activeProject = ENGINEERING_PROJECTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? ENGINEERING_PROJECTS.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ENGINEERING_PROJECTS.length);
  };

  const handleVisualMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setImgTilt({ rx: -py * 5, ry: px * 5 });
  };

  return (
    <section
      id="projects"
      ref={stageRef}
      className="relative z-10 border-t border-[#191919] py-28 md:py-36"
    >
      <motion.div style={{ scale: stageScale }} className="mx-auto max-w-7xl px-6">
        {/* Section Header + Stage Navigation */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#B99A63]">
              <GlitchText text="03 // ENGINEERING PROJECT STAGE" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#EEEEEE] md:text-5xl">
              Selected Systems Gallery
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              data-magnetic
              data-cursor-label="PREV"
              className="chamfer-sm flex h-10 w-10 items-center justify-center border border-[#262626] bg-[#080808] text-[#B9B9B9] transition-colors hover:border-[#B99A63] hover:text-[#EEEEEE]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs tracking-[0.2em] text-[#B9B9B9]">
              0{activeIndex + 1} / 0{ENGINEERING_PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              data-magnetic
              data-cursor-label="NEXT"
              className="chamfer-sm flex h-10 w-10 items-center justify-center border border-[#262626] bg-[#080808] text-[#B9B9B9] transition-colors hover:border-[#B99A63] hover:text-[#EEEEEE]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Interactive Project Index Bar */}
        <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {ENGINEERING_PROJECTS.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                data-magnetic
                data-cursor-label={`0${idx + 1}`}
                className={`chamfer-sm border px-4 py-3 text-left transition-all duration-300 ${
                  active
                    ? "border-[#B99A63] bg-[#101010] text-[#EEEEEE]"
                    : "border-[#191919] bg-[#080808] text-[#77797D] hover:border-[#333333] hover:text-[#B9B9B9]"
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#B99A63]">
                  0{idx + 1}
                </div>
                <div className="mt-1 truncate text-xs font-medium">{proj.title}</div>
              </button>
            );
          })}
        </div>

        {/* Full-Width Interactive Project Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.985 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ObsidianSurface chamfer="lg" tilt={false}>
              <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-12">
                {/* Large 3D Perspective Visual Stage */}
                <div className="lg:col-span-7">
                  <div
                    onMouseMove={handleVisualMove}
                    onMouseLeave={() => setImgTilt({ rx: 0, ry: 0 })}
                    style={{
                      transform: `perspective(1200px) rotateX(${imgTilt.rx}deg) rotateY(${imgTilt.ry}deg)`,
                      transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="chamfer-md group/stage relative aspect-[16/10] w-full overflow-hidden border border-[#242424] bg-[#030303] shadow-[0_30px_80px_rgba(0,0,0,0.9)]"
                  >
                    {activeProject.image ? (
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        className="h-full w-full object-cover object-top opacity-85 transition-transform duration-700 group-hover/stage:scale-[1.04] group-hover/stage:opacity-100"
                      />
                    ) : (
                      <DomainArchitecturalVisual project={activeProject} />
                    )}

                    {/* Reflective Metallic Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/85 via-transparent to-[#EEEEEE]/[0.04]"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#B9B9B9]">
                      <span>{`${activeProject.code} // ${activeProject.status}`}</span>
                      <span className="text-[#B99A63]">{activeProject.year}</span>
                    </div>
                  </div>
                </div>

                {/* Right Editorial Specification */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.24em] text-[#B99A63]">
                      {activeProject.category}
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#EEEEEE] md:text-3xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#B9B9B9]">
                      {activeProject.description}
                    </p>

                    {/* Stack Indicators */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="chamfer-sm border border-[#262626] bg-[#101010] px-3 py-1 font-mono text-[11px] text-[#EEEEEE]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Engineering Architecture */}
                    <div className="mt-6 border-t border-[#191919] pt-5">
                      <button
                        type="button"
                        onClick={() => setShowArchitecture((prev) => !prev)}
                        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#B99A63]"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>
                          {showArchitecture ? "ARCHITECTURE SPECIFICATIONS" : "EXPAND SPECIFICATIONS"}
                        </span>
                      </button>

                      {showArchitecture && (
                        <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B9B9B9]">
                          <p className="text-[#EEEEEE]/90">{activeProject.contribution}</p>
                          <ul className="space-y-1.5 text-[#8E9094]">
                            {activeProject.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#B99A63]" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Direct Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#191919] pt-5">
                    {activeProject.githubUrl ? (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-magnetic
                        data-cursor-label="CODE"
                        className="chamfer-sm inline-flex items-center gap-2 border border-[#2B2B2B] bg-[#101010] px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#EEEEEE] transition-colors hover:border-[#B99A63]"
                      >
                        <Code2 className="h-3.5 w-3.5 text-[#B99A63]" />
                        <span>REPOSITORY</span>
                      </a>
                    ) : (
                      <span className="chamfer-sm inline-flex items-center gap-2 border border-[#1E1E1E] bg-[#080808] px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#77797D]">
                        <Lock className="h-3 w-3" />
                        <span>PRIVATE REPO</span>
                      </span>
                    )}

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-magnetic
                        data-cursor-label="LIVE"
                        className="chamfer-sm inline-flex items-center gap-2 bg-[#EEEEEE] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#030303] transition-colors hover:bg-[#B99A63]"
                      >
                        <span>LIVE DEPLOYMENT</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ObsidianSurface>
          </motion.div>
        </AnimatePresence>

        {/* Free-Fall Gravity Repository Matrix (All 12 Repositories) */}
        <div className="mt-20 border-t border-[#191919] pt-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] tracking-[0.26em] text-[#B99A63]">
                ALL REPOSITORIES // FREE-FALL GRAVITY DROP
              </span>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#EEEEEE] md:text-3xl">
                COMPLETE REPOSITORY MATRIX
              </h3>
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#77797D]">
              12 SYSTEMS · CLICK TO LAUNCH
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_REPOS_GRAVITY.map((repo, idx) => (
              <motion.div
                key={repo.slug}
                initial={{ opacity: 0, y: -140, rotate: idx % 2 === 0 ? -9 : 9 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  type: "spring",
                  stiffness: 170,
                  damping: 13,
                  mass: 1.15,
                  delay: idx * 0.06,
                }}
              >
                <ObsidianSurface tilt chamfer="sm" className="h-full">
                  <div
                    data-magnetic
                    data-cursor-label="REPO"
                    className="flex h-full flex-col justify-between p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono text-[10px] tracking-[0.22em]"
                        style={{ color: repo.accent }}
                      >
                        {repo.num}
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.18em] text-[#77797D]">
                        {repo.liveUrl ? "LIVE" : repo.repoUrl ? "PUBLIC" : "PRIVATE"}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h4 className="text-lg font-bold tracking-wide text-[#EEEEEE]">
                        {repo.name}
                      </h4>
                      <p
                        className="mt-1 font-mono text-[10px] tracking-[0.16em]"
                        style={{ color: repo.accent }}
                      >
                        {repo.tag}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#191919] pt-3 font-mono text-[10px] text-[#77797D]">
                      <span>{repo.stack}</span>
                      <div className="flex items-center gap-2">
                        {repo.repoUrl && (
                          <a
                            href={repo.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${repo.name} repository`}
                            className="text-[#B9B9B9] hover:text-[#EEEEEE]"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {repo.liveUrl && (
                          <a
                            href={repo.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${repo.name} live demo`}
                            className="text-[#B99A63] hover:text-[#EEEEEE]"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </ObsidianSurface>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
