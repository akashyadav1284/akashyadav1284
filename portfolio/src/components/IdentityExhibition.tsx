"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SingularityCore = dynamic(() => import("./SingularityCore"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const FIRST_NAME = ["A", "K", "A", "S", "H"];

export default function IdentityExhibition() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Dramatic yet smooth zoom-scroll perspective transition
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.15]);
  const portraitParallax = useTransform(scrollYProgress, [0, 1], [0, 75]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".arch-line",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.05, stagger: 0.14, ease: "power3.out" }
      );
    }, frameRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="identity"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20"
    >
      {/* Initial traveling metallic reflection across pure black */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "-115%", opacity: 0.8 }}
        animate={{ x: "185%", opacity: 0 }}
        transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#EEEEEE]/16 to-transparent"
      />

      <motion.div
        ref={frameRef}
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6"
      >
        <div className="arch-line h-px w-full bg-gradient-to-r from-[#B99A63]/80 via-[#191919] to-transparent" />

        <div className="mt-5 mb-12 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.26em] text-[#77797D]">
          <span>BLACK MATTER // DIGITAL ARCHITECTURE</span>
          <span className="inline-flex items-center gap-2 text-[#EEEEEE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A63]" />
            AVAILABLE FOR BUILDING
          </span>
        </div>

        {/* Clean Asymmetric Exhibition: Giant Typography Left + Pixel-Printing Portrait Right */}
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden">
              <h1
                aria-label="AKASH YADAV"
                className="flex flex-wrap items-baseline gap-x-2 text-[clamp(3.8rem,11.5vw,8.8rem)] font-extrabold leading-[0.86] tracking-[0.14em]"
              >
                {FIRST_NAME.map((letter, idx) => (
                  <motion.span
                    key={`${letter}-${idx}`}
                    initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.78,
                      delay: 0.25 + idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block bg-gradient-to-b from-[#EEEEEE] via-[#D8D8D8] to-[#77797D] bg-clip-text text-transparent"
                  >
                    {letter}
                  </motion.span>
                ))}
              </h1>

              {/* Metallic sheen passing across AKASH */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-45%", opacity: 0 }}
                animate={{ x: "135%", opacity: [0, 0.85, 0] }}
                transition={{ duration: 1.4, delay: 0.78, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/4 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#B99A63]/35 to-transparent"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="mt-4 flex items-center gap-5"
            >
              <span className="h-px w-14 bg-[#B99A63]" />
              <span className="text-xl font-light tracking-[0.58em] text-[#B9B9B9] md:text-2xl">
                YADAV
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05 }}
              className="mt-8 font-mono text-xs uppercase tracking-[0.26em] text-[#B9B9B9] md:text-sm"
            >
              Full Stack Developer <span className="text-[#B99A63]">/</span> AI-ML Engineer{" "}
              <span className="text-[#B99A63]">/</span> Software Architect
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.25 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                data-magnetic
                data-cursor-label="WORK"
                className="chamfer-sm inline-flex items-center gap-3 bg-[#EEEEEE] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#030303] transition-colors hover:bg-[#B99A63]"
              >
                <span>ENGINEERING STAGE</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#architecture"
                data-magnetic
                data-cursor-label="TECH"
                className="chamfer-sm inline-flex items-center gap-3 border border-[#2B2B2B] bg-[#0B0B0C] px-6 py-3.5 font-mono text-xs tracking-[0.2em] text-[#B9B9B9] transition-colors hover:border-[#B99A63] hover:text-[#EEEEEE]"
              >
                <span>ARCHITECTURE</span>
              </a>
            </motion.div>
          </div>

          {/* Interactive 3D Black Matter Singularity Core */}
          <motion.div
            style={{ y: portraitParallax }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="lg:col-span-5"
          >
            <SingularityCore />
          </motion.div>
        </div>

        <div className="arch-line mt-14 h-px w-full bg-gradient-to-r from-transparent via-[#191919] to-[#B99A63]/60" />
      </motion.div>
    </section>
  );
}
