"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticCursor from "@/components/MagneticCursor";
import Navbar from "@/components/Navbar";
import IdentityExhibition from "@/components/IdentityExhibition";
import TechArchitecture from "@/components/TechArchitecture";
import ProjectsStage from "@/components/ProjectsStage";
import GitHubTelemetry from "@/components/GitHubTelemetry";
import ExperienceAchievements from "@/components/ExperienceAchievements";
import ContactSection from "@/components/ContactSection";

gsap.registerPlugin(ScrollTrigger);

const ObsidianScene = dynamic(() => import("@/components/ObsidianScene"), {
  ssr: false,
});

export default function HomePage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!mainRef.current) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".bm-section-stage");
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.45, scale: 0.93, y: 52 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 88%",
              end: "top 35%",
              scrub: 0.6,
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030303] text-[#EEEEEE]">
      <ObsidianScene />
      <MagneticCursor />
      <Navbar />

      <main ref={mainRef} className="relative z-10">
        <IdentityExhibition />
        <div className="bm-section-stage">
          <TechArchitecture />
        </div>
        <div className="bm-section-stage">
          <ProjectsStage />
        </div>
        <div className="bm-section-stage">
          <GitHubTelemetry />
        </div>
        <div className="bm-section-stage">
          <ExperienceAchievements />
        </div>
        <div className="bm-section-stage">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
