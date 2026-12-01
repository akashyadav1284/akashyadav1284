"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TECH_MODULES, type TechItem } from "@/data/portfolioData";
import GlitchText from "./GlitchText";

const TAB_LABELS: Array<{ id: string; code: string; label: string; sub: string }> = [
  { id: "all", code: "00", label: "ALL ARSENAL", sub: "COMPLETE STACK" },
  { id: "core", code: "01", label: "CORE", sub: "C++ · DSA" },
  { id: "fullstack", code: "02", label: "FULL STACK", sub: "WEB · APIS" },
  { id: "ai", code: "03", label: "AI / ML", sub: "NEURAL · ML" },
  { id: "cloud", code: "04", label: "CLOUD", sub: "DOCKER · CI" },
  { id: "iot", code: "05", label: "EDGE IOT", sub: "ESP32 · HW" },
];

interface FlippingSkillTileProps {
  item: TechItem & { systemLabel: string };
  dimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function FlippingSkillTile({
  item,
  dimmed,
  onHoverStart,
  onHoverEnd,
}: FlippingSkillTileProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: dimmed ? 0.42 : 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onMouseEnter={() => {
        setFlipped(true);
        onHoverStart();
      }}
      onMouseLeave={() => {
        setFlipped(false);
        onHoverEnd();
      }}
      onClick={() => setFlipped((prev) => !prev)}
      data-magnetic
      data-cursor-label="FLIP"
      className="perspective-1400 h-[230px] cursor-pointer"
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT FACE: Large HD Machined Obsidian Chamfered Tile */}
        <div className="backface-hidden chamfer-md absolute inset-0 bg-gradient-to-br from-[#343437] via-[#1B1B1D] to-[#3B301E] p-[1.5px] shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
          <div className="chamfer-md relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#131315] via-[#09090A] to-[#040405] p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#EEEEEE]/35 to-transparent"
            />

            <div className="flex items-start justify-between">
              <div className="chamfer-sm flex h-16 w-16 items-center justify-center border border-[#2B2B2E] bg-[#040405] p-3 shadow-[inset_0_1px_12px_rgba(255,255,255,0.04)]">
                <img
                  src={item.logo}
                  alt={item.name}
                  className="h-10 w-10 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#B99A63]">
                {item.systemLabel}
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-wide text-[#EEEEEE]">{item.name}</h3>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#77797D]">
                <span>{item.projects.length} VERIFIED PROJECTS</span>
                <span className="text-[#B9B9B9]">HOVER TO FLIP ↻</span>
              </div>
            </div>
          </div>
        </div>

        {/* BACK FACE: Frosted Glassmorphic Theme Revealed on Hover */}
        <div className="backface-hidden rotate-y-180 chamfer-md absolute inset-0 bg-gradient-to-br from-[#EEEEEE]/45 via-[#B99A63]/45 to-[#333336] p-[1.5px] shadow-[0_30px_80px_rgba(0,0,0,0.95)]">
          <div
            className="chamfer-md relative flex h-full w-full flex-col justify-between overflow-hidden p-7 backdrop-blur-2xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(238,238,238,0.12) 0%, rgba(28,28,31,0.88) 45%, rgba(12,12,14,0.96) 100%)",
            }}
          >
            {/* Glassmorphic Specular Corner Glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#EEEEEE]/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#B99A63]/15 blur-2xl"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#B99A63]">
                  {item.name.toUpperCase()}
                </span>
                <img src={item.logo} alt={item.name} className="h-6 w-6 object-contain opacity-90" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#EEEEEE]/90">{item.role}</p>
            </div>

            <div className="relative z-10 border-t border-[#EEEEEE]/15 pt-3.5">
              <div className="mb-2 font-mono text-[9px] tracking-[0.22em] text-[#B9B9B9]">
                USED IN
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.projects.map((p) => (
                  <span
                    key={p}
                    className="chamfer-sm border border-[#EEEEEE]/20 bg-[#EEEEEE]/10 px-2.5 py-1 font-mono text-[10px] text-[#EEEEEE]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TechArchitecture() {
  const [activeTab, setActiveTab] = useState("all");
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const visibleItems =
    activeTab === "all"
      ? TECH_MODULES.flatMap((m) =>
          m.items.map((it) => ({
            ...it,
            systemLabel: TAB_LABELS.find((t) => t.id === m.id)?.label || m.title,
          }))
        )
      : (TECH_MODULES.find((m) => m.id === activeTab)?.items || []).map((it) => ({
          ...it,
          systemLabel: TAB_LABELS.find((t) => t.id === activeTab)?.label || "",
        }));

  return (
    <section id="architecture" className="relative z-10 border-t border-[#191919] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#B99A63]">
              <GlitchText text="02 // ENGINEERING ARSENAL" />
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#EEEEEE] md:text-6xl">
              TECHNICAL ARCHITECTURE
            </h2>
          </div>
          <span className="font-mono text-xs tracking-[0.22em] text-[#77797D]">
            HOVER ANY TILE TO FLIP INTO GLASSMORPHIC SPEC
          </span>
        </div>

        {/* Large HD Chamfered System Tabs */}
        <div className="mb-12 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {TAB_LABELS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                data-magnetic
                data-cursor-label={tab.code}
                className={`chamfer-md group relative overflow-hidden border px-5 py-6 text-left transition-all duration-300 ${
                  active
                    ? "border-[#B99A63] bg-gradient-to-b from-[#171719] to-[#0B0B0C] shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
                    : "border-[#1F1F22] bg-[#080809] hover:border-[#3A3A3D] hover:bg-[#0E0E10]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#EEEEEE]/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />
                <div className="font-mono text-[10px] tracking-[0.24em] text-[#B99A63]">
                  {tab.code}
                </div>
                <div className="mt-2 text-lg font-bold tracking-wider text-[#EEEEEE]">
                  {tab.label}
                </div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.18em] text-[#77797D]">
                  {tab.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* Large HD 3D Flipping Glassmorphic Tiles Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <FlippingSkillTile
              key={`${activeTab}-${item.name}`}
              item={item}
              dimmed={hoveredName !== null && hoveredName !== item.name}
              onHoverStart={() => setHoveredName(item.name)}
              onHoverEnd={() => setHoveredName(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
