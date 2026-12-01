"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolioData";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SOCIAL_LINKS.email}`;
    }
  };

  return (
    <section id="contact" className="relative z-10 border-t border-[#161618] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <ObsidianSurface chamfer="lg">
          <div className="p-8 md:p-14">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.3em] text-[#C6A56B]">
                  <GlitchText text="06 // TRANSMISSION NODE" />
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F4F4F4] md:text-5xl">
                  Available for engineering collaboration and ambitious builds.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#777B80] md:text-base">
                  Open to software engineering internships, AI/ML research collaborations, and
                  architecting full-stack web or IoT systems.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    data-magnetic
                    data-cursor-label="MAIL"
                    className="chamfer-sm inline-flex items-center gap-3 bg-[#F4F4F4] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#050505] transition-colors hover:bg-[#C6A56B]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>DISPATCH EMAIL</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-magnetic
                    data-cursor-label="COPY"
                    className="chamfer-sm inline-flex items-center gap-2.5 border border-[#2C2C2E] bg-[#0B0B0C] px-5 py-3.5 font-mono text-xs tracking-[0.18em] text-[#BFC1C3] transition-colors hover:border-[#C6A56B]/60 hover:text-[#F4F4F4]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#C6A56B]" />
                        <span>COPIED ADDRESS</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#777B80]" />
                        <span>{SOCIAL_LINKS.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#1D1D1F] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div className="font-mono text-[10px] tracking-[0.24em] text-[#777B80]">
                  VERIFIED CHANNELS
                </div>
                <div className="mt-6 space-y-3">
                  {[
                    { label: "GITHUB", handle: "akashyadav1284", href: SOCIAL_LINKS.github },
                    { label: "LINKEDIN", handle: "in/akasxhyadav", href: SOCIAL_LINKS.linkedin },
                    { label: "INSTAGRAM", handle: "@akasxh_yadav", href: SOCIAL_LINKS.instagram },
                  ].map((ch) => (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-magnetic
                      data-cursor-label="OPEN"
                      className="chamfer-sm flex items-center justify-between border border-[#1E1E20] bg-[#070708] px-5 py-4 transition-colors hover:border-[#C6A56B]/50"
                    >
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.22em] text-[#777B80]">
                          {ch.label}
                        </div>
                        <div className="mt-1 text-sm font-medium text-[#F4F4F4]">{ch.handle}</div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#C6A56B]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ObsidianSurface>

        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#141416] pt-8 font-mono text-[10px] tracking-[0.24em] text-[#777B80] sm:flex-row">
          <span>AKASH YADAV — OBSIDIAN ARCHITECTURE</span>
          <span>ENGINEERED WITH NEXT.JS · THREE.JS · FRAMER MOTION</span>
        </footer>
      </div>
    </section>
  );
}
