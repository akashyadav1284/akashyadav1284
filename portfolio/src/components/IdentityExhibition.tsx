"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SOCIAL_LINKS } from "@/data/portfolioData";
import ObsidianSurface from "./ObsidianSurface";

gsap.registerPlugin(ScrollTrigger);

const FIRST_NAME = ["A", "K", "A", "S", "H"];

interface IdentityModule {
  id: string;
  code: string;
  title: string;
  summary: string;
  details: string[];
  links?: { label: string; href: string }[];
}

const IDENTITY_MODULES: IdentityModule[] = [
  {
    id: "identity",
    code: "01",
    title: "PERSONAL IDENTITY",
    summary: "Akash Yadav — Full Stack Developer / AI-ML Engineer",
    details: [
      "Location: Haryana, India",
      "GitHub Handle: akashyadav1284",
      "Active across full-stack web engineering, applied machine learning, and hardware-connected IoT systems.",
    ],
  },
  {
    id: "specialization",
    code: "02",
    title: "ENGINEERING SPECIALIZATION",
    summary: "Full Stack Architecture · Neural Networks · Edge IoT · C++ DSA",
    details: [
      "Full Stack Architecture: Next.js, TypeScript, Node.js, Express, FastAPI, MongoDB & MySQL",
      "Neural Networks & Deep Learning: PyTorch, TensorFlow, Scikit-learn, Anomaly & Drift Detection",
      "Edge IoT Systems: ESP32 firmware telemetry integrated with real-time WebSocket ML inference",
      "Data Structures & Algorithms: C++ problem solving and modular object-oriented system design",
    ],
  },
  {
    id: "education",
    code: "03",
    title: "EDUCATION",
    summary: "B.Tech CSE (AI & ML) — Lovely Professional University",
    details: [
      "Degree: Bachelor of Technology in Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
      "Academic Standing: Current CGPA 8.11",
      "Competitive Foundations: 97.6 percentile in JEE Main 2025 · JEE Advanced 2025 Qualifier · 99.96 percentile in Naukri Campus Young Turks 2025",
    ],
  },
  {
    id: "philosophy",
    code: "04",
    title: "PROFESSIONAL PHILOSOPHY",
    summary: "Precision over noise. Depth over decorative excess.",
    details: [
      "Black is the foundation. Titanium is the material. Depth is the structure.",
      "Every layer—from ESP32 sensor frames to database indices and 3D motion—is engineered for clarity, resilience, and measurable execution.",
    ],
  },
  {
    id: "connect",
    code: "05",
    title: "CONNECT / SOCIAL LINKS",
    summary: "Direct engineering channels & public repositories",
    details: ["Available for software engineering collaborations, AI/ML research, and ambitious builds."],
    links: [
      { label: "GitHub ↗", href: SOCIAL_LINKS.github },
      { label: "LinkedIn ↗", href: SOCIAL_LINKS.linkedin },
      { label: "Email ↗", href: `mailto:${SOCIAL_LINKS.email}` },
      { label: "Instagram ↗", href: SOCIAL_LINKS.instagram },
    ],
  },
];

export default function IdentityExhibition() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeModule, setActiveModule] = useState<string>("identity");
  const [portraitTilt, setPortraitTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const portraitParallax = useTransform(scrollYProgress, [0, 1], [0, 65]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".arch-line",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.1, stagger: 0.12, ease: "power3.out" }
      );
    }, frameRef);

    return () => ctx.revert();
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPortraitTilt({ rx: -py * 6, ry: px * 6 });
  };

  return (
    <section
      id="identity"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20"
    >
      {/* Initial metallic sheen sweep across pure black */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "-110%", opacity: 0.75 }}
        animate={{ x: "180%", opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#EEEEEE]/12 to-transparent"
      />

      <motion.div
        ref={frameRef}
        style={{ scale: heroScale }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6"
      >
        {/* Top Architectural Construction Line */}
        <div className="arch-line h-px w-full bg-gradient-to-r from-[#B99A63]/70 via-[#191919] to-transparent" />

        <div className="mt-5 mb-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.26em] text-[#787A7E]">
          <span>BLACK MATTER // PERSONAL IDENTITY EXHIBITION</span>
          <span className="inline-flex items-center gap-2 text-[#EEEEEE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A63]" />
            AVAILABLE FOR BUILDING
          </span>
        </div>

        {/* Name Typography Centerpiece */}
        <div className="relative mb-12 overflow-hidden">
          <h1
            aria-label="AKASH YADAV"
            className="flex flex-wrap items-baseline gap-x-2 text-[clamp(3.4rem,10.5vw,8rem)] font-extrabold leading-[0.88] tracking-[0.14em]"
          >
            {FIRST_NAME.map((letter, idx) => (
              <motion.span
                key={`${letter}-${idx}`}
                initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.75,
                  delay: 0.25 + idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block bg-gradient-to-b from-[#EEEEEE] via-[#D4D4D4] to-[#7E8084] bg-clip-text text-transparent"
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          {/* Metallic Light Reflection Passing Across AKASH Typography */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-40%", opacity: 0 }}
            animate={{ x: "130%", opacity: [0, 0.75, 0] }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#B99A63]/25 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-4 flex flex-wrap items-center gap-5"
          >
            <span className="h-px w-14 bg-[#B99A63]" />
            <span className="text-lg font-light tracking-[0.55em] text-[#B9B9B9] md:text-2xl">
              YADAV
            </span>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#77797D]">
              FULL STACK DEVELOPER / AI-ML ENGINEER
            </span>
          </motion.div>
        </div>

        {/* 3D Identity Exhibition Grid: Floating Portrait Left + Interactive Expandable Modules Right */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* LEFT / CENTER: Original Portrait in 3D Architectural Frame (UNCHANGED PHOTO) */}
          <motion.div
            style={{ y: portraitParallax }}
            initial={{ opacity: 0, scale: 0.9, rotateY: 14 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.05, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setPortraitTilt({ rx: 0, ry: 0 })}
              data-magnetic
              data-cursor-label="ID"
              style={{
                transform: `perspective(1200px) rotateX(${portraitTilt.rx}deg) rotateY(${portraitTilt.ry}deg)`,
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative mx-auto max-w-[380px]"
            >
              {/* Layered Titanium Backplane */}
              <div
                aria-hidden="true"
                className="chamfer-lg absolute -inset-3 translate-x-2 translate-y-2 border border-[#B99A63]/25 bg-[#080808]"
              />

              {/* Outer Machined Chamfer Frame */}
              <div className="chamfer-lg relative bg-gradient-to-br from-[#B9B9B9]/40 via-[#191919] to-[#B99A63]/40 p-[1.5px] shadow-[0_32px_90px_rgba(0,0,0,0.95)]">
                <div className="chamfer-lg relative overflow-hidden bg-[#080808] p-4">
                  {/* Cinematic top spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#EEEEEE]/10 to-transparent"
                  />

                  <div className="chamfer-md relative aspect-[4/4.3] overflow-hidden border border-[#191919] bg-[#030303]">
                    <img
                      src="/images/akash-profile.jpg"
                      alt="Akash Yadav"
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#191919] pt-3 font-mono text-[10px] tracking-[0.2em] text-[#B9B9B9]">
                    <span>AKASH YADAV</span>
                    <span className="text-[#B99A63]">HARYANA, INDIA</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 5 Separate Expandable Architectural Information Modules */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.15 }}
            className="space-y-3 lg:col-span-7"
          >
            {IDENTITY_MODULES.map((mod) => {
              const isOpen = activeModule === mod.id;
              return (
                <ObsidianSurface
                  key={mod.id}
                  chamfer="sm"
                  tilt
                  onClick={() => setActiveModule(isOpen ? "" : mod.id)}
                  className={`cursor-pointer ${isOpen ? "ring-1 ring-[#B99A63]/65" : ""}`}
                >
                  <div
                    data-magnetic
                    data-cursor-label={isOpen ? "FOLD" : "OPEN"}
                    className="px-6 py-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[11px] tracking-[0.22em] text-[#B99A63]">
                          {mod.code}
                        </span>
                        <div>
                          <h2 className="font-mono text-xs font-semibold tracking-[0.22em] text-[#EEEEEE]">
                            {mod.title}
                          </h2>
                          <p className="mt-0.5 text-sm text-[#B9B9B9]">{mod.summary}</p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#B9B9B9] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#B99A63]" : ""
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-2 border-t border-[#191919] pt-4 text-xs leading-relaxed text-[#B9B9B9]/90 md:text-sm">
                            {mod.details.map((line) => (
                              <div key={line} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1 w-1 shrink-0 bg-[#B99A63]" />
                                <span>{line}</span>
                              </div>
                            ))}

                            {mod.links && (
                              <div className="mt-3 flex flex-wrap gap-3 pt-2">
                                {mod.links.map((lk) => (
                                  <a
                                    key={lk.label}
                                    href={lk.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="chamfer-sm inline-flex items-center gap-1.5 border border-[#2A2A2A] bg-[#101010] px-3.5 py-1.5 font-mono text-[11px] text-[#EEEEEE] transition-colors hover:border-[#B99A63] hover:text-[#B99A63]"
                                  >
                                    <span>{lk.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ObsidianSurface>
              );
            })}
          </motion.div>
        </div>

        <div className="arch-line mt-12 h-px w-full bg-gradient-to-r from-transparent via-[#191919] to-[#B99A63]/50" />
      </motion.div>
    </section>
  );
}
