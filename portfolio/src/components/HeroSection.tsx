"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";

const FIRST_NAME = ["A", "K", "A", "S", "H"];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20"
    >
      {/* Initial traveling metallic light reflection */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "-120%", opacity: 0.7 }}
        animate={{ x: "180%", opacity: 0 }}
        transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#F4F4F4]/12 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        {/* Architectural Construction Frame */}
        <motion.div
          style={{ y: frameY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="relative border-y border-[#1E1E1E] py-12 md:py-16"
        >
          {/* Precision Top Corner Ticks */}
          <div className="mb-10 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#777B80]">
            <span>SYS.IDENTITY // 001</span>
            <span className="inline-flex items-center gap-2.5 text-[#BFC1C3]">
              <span className="h-2 w-2 rounded-full bg-[#C6A56B]" />
              AVAILABLE FOR BUILDING
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Primary Architectural Typography */}
            <motion.div
              style={{ scale: titleScale, opacity: titleOpacity }}
              className="lg:col-span-8"
            >
              <h1
                aria-label="AKASH YADAV"
                className="flex flex-wrap items-baseline gap-x-2 text-[clamp(3.6rem,11vw,8.5rem)] font-extrabold leading-[0.9] tracking-[0.14em] text-[#F4F4F4]"
              >
                {FIRST_NAME.map((letter, idx) => (
                  <motion.span
                    key={`${letter}-${idx}`}
                    initial={{ opacity: 0, y: 34, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.75,
                      delay: 0.35 + idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block bg-gradient-to-b from-[#F4F4F4] via-[#E5E6E8] to-[#8C8F94] bg-clip-text text-transparent"
                  >
                    {letter}
                  </motion.span>
                ))}
              </h1>

              {/* Surname Reveal */}
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.95, ease: "easeOut" }}
                className="mt-4 flex items-center gap-5"
              >
                <span className="h-px w-14 bg-gradient-to-r from-[#C6A56B] to-transparent" />
                <span className="text-xl font-light tracking-[0.58em] text-[#BFC1C3] md:text-2xl">
                  YADAV
                </span>
              </motion.div>

              {/* Title & Engineering Descriptor */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 1.2 }}
                className="mt-8 max-w-xl font-mono text-xs uppercase tracking-[0.26em] text-[#777B80] md:text-sm"
              >
                Full Stack Developer <span className="text-[#C6A56B]">|</span> AI/ML Engineer{" "}
                <span className="text-[#C6A56B]">|</span> Software Architect
              </motion.p>

              {/* Minimal Action Links */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.38 }}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#projects"
                  data-magnetic
                  data-cursor-label="WORK"
                  className="chamfer-sm inline-flex items-center gap-3 bg-[#F4F4F4] px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#C6A56B]"
                >
                  <span>EXPLORE CASE STUDIES</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#architecture"
                  data-magnetic
                  data-cursor-label="TECH"
                  className="chamfer-sm inline-flex items-center gap-3 border border-[#2C2C2E] bg-[#0B0B0C] px-6 py-3.5 font-mono text-xs tracking-[0.2em] text-[#BFC1C3] transition-colors hover:border-[#C6A56B]/60 hover:text-[#F4F4F4]"
                >
                  <span>SYSTEM ARCHITECTURE</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Original Photograph inside 3D Depth Chamfered Container (UNCHANGED ORIGINAL IMAGE) */}
            <motion.div
              style={{ y: photoY }}
              initial={{ opacity: 0, scale: 0.92, rotateY: 12 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.1, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="mx-auto max-w-[300px]">
                <div className="chamfer-card bg-gradient-to-br from-[#C6A56B]/45 via-[#2B2C2E] to-[#171717] p-[1px]">
                  <div className="chamfer-card relative overflow-hidden bg-[#0A0A0A] p-3">
                    <div className="relative aspect-square overflow-hidden bg-[#050505]">
                      <img
                        src="/images/akash-profile.jpg"
                        alt="Akash Yadav — Software Architect"
                        className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#1D1D1F] pt-2.5 font-mono text-[10px] tracking-[0.2em] text-[#777B80]">
                      <span>AKASHYADAV1284</span>
                      <span className="text-[#C6A56B]">LPU // CSE-AIML</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
