"use client";

import dynamic from "next/dynamic";
import MagneticCursor from "@/components/MagneticCursor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TechArchitecture from "@/components/TechArchitecture";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import GitHubTelemetry from "@/components/GitHubTelemetry";
import ExperienceAchievements from "@/components/ExperienceAchievements";
import ContactSection from "@/components/ContactSection";

const ObsidianScene = dynamic(() => import("@/components/ObsidianScene"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F4F4F4]">
      <ObsidianScene />
      <MagneticCursor />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <TechArchitecture />
        <ProjectsShowcase />
        <GitHubTelemetry />
        <ExperienceAchievements />
        <ContactSection />
      </main>
    </div>
  );
}
