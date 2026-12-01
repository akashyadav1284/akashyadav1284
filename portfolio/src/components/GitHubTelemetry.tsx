"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import CommitBreakoutGame from "./CommitBreakoutGame";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

interface HeatmapDay {
  date: string;
  count: number;
  level: number;
}

interface LanguageMetric {
  name: string;
  count: number;
  percentage: number;
}

interface TelemetryPayload {
  available: boolean;
  reason?: string;
  source?: string;
  username: string;
  totalContributions?: number;
  totalCommits?: number | null;
  pullRequests?: number | null;
  issues?: number | null;
  publicRepos?: number;
  totalStars?: number | null;
  followers?: number | null;
  currentStreak?: number;
  longestStreak?: number;
  activeDays?: number;
  languages?: LanguageMetric[];
  heatmap?: HeatmapDay[];
  recentRepos?: Array<{
    name: string;
    language: string;
    stars: number;
    pushedAt: string;
    url: string;
  }>;
  fetchedAt?: string;
}

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

const LANG_COLOR_MAP: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#264DE4",
  "C++": "#00599C",
  C: "#A8B9CC",
};

const HEATMAP_PALETTE = [
  "bg-[#121212]",
  "bg-[#2B2B2B]",
  "bg-[#5A5A5A]",
  "bg-[#B9B9B9]",
  "bg-[#B99A63]",
];

export default function GitHubTelemetry() {
  const [data, setData] = useState<TelemetryPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);
  const [hoveredLang, setHoveredLang] = useState<LanguageMetric | null>(null);
  const [showTimeline, setShowTimeline] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((r) => r.json())
      .then((json: TelemetryPayload) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) {
          setData({ available: false, reason: "Telemetry endpoint unreachable.", username: "akashyadav1284" });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Group heatmap days into 52 columns of 7 rows
  const weeks: HeatmapDay[][] = [];
  if (data?.heatmap) {
    for (let i = 0; i < data.heatmap.length; i += 7) {
      weeks.push(data.heatmap.slice(i, i + 7));
    }
  }

  return (
    <section id="telemetry" className="relative z-10 border-t border-[#191919] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#B99A63]">
              <GlitchText text="04 // INTERACTIVE GITHUB TELEMETRY" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#EEEEEE] md:text-5xl">
              Live Engineering Activity
            </h2>
          </div>

          <a
            href="https://github.com/akashyadav1284"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-cursor-label="OPEN"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#B9B9B9] hover:text-[#B99A63]"
          >
            <span>@AKASHYADAV1284</span>
            <ArrowUpRight className="h-4 w-4 text-[#B99A63]" />
          </a>
        </div>

        <ObsidianSurface chamfer="lg" tilt={false}>
          <div className="p-7 md:p-10">
            {loading ? (
              <div className="py-12 font-mono text-xs tracking-[0.24em] text-[#77797D]">
                SYNCHRONIZING REAL GITHUB TELEMETRY...
              </div>
            ) : data && data.available ? (
              <div className="space-y-10">
                {/* Metallic Numerical Indicators */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      label: "CONTRIBUTIONS (1Y)",
                      value: data.totalContributions ?? 0,
                      sub: `${data.activeDays ?? 0} active days`,
                    },
                    {
                      label: "PUBLIC REPOSITORIES",
                      value: data.publicRepos ?? 0,
                      sub: data.totalStars !== null && data.totalStars !== undefined
                        ? `${data.totalStars} stars earned`
                        : "Live GitHub count",
                    },
                    {
                      label: "CONTRIBUTION STREAK",
                      value: data.currentStreak ?? 0,
                      suffix: "D",
                      sub: `Longest: ${data.longestStreak ?? 0} days`,
                    },
                    {
                      label: data.totalCommits !== null && data.totalCommits !== undefined
                        ? "COMMITS / PRS / ISSUES"
                        : "ACTIVE DAYS (1Y)",
                      value: data.totalCommits ?? data.activeDays ?? 0,
                      sub:
                        data.pullRequests !== null && data.pullRequests !== undefined
                          ? `PRs: ${data.pullRequests} · Issues: ${data.issues ?? 0}`
                          : "Direct from contribution graph",
                    },
                  ].map((metric) => (
                    <div
                      key={metric.label}
                      className="chamfer-sm border border-[#1E1E1E] bg-[#080808] p-5"
                    >
                      <div className="font-mono text-[10px] tracking-[0.22em] text-[#77797D]">
                        {metric.label}
                      </div>
                      <div className="mt-3 text-4xl font-bold tracking-tight text-[#EEEEEE]">
                        <AnimatedCounter value={metric.value} suffix={metric.suffix || ""} />
                      </div>
                      <div className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#B99A63]">
                        {metric.sub}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive Contribution Heatmap (Hover for exact Date + Count) */}
                <div className="border-t border-[#191919] pt-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="font-mono text-[10px] tracking-[0.24em] text-[#B9B9B9]">
                      INTERACTIVE CONTRIBUTION HEATMAP (HOVER CELLS TO INSPECT)
                    </div>
                    <div className="chamfer-sm border border-[#242424] bg-[#080808] px-3.5 py-1.5 font-mono text-[11px] text-[#EEEEEE]">
                      {hoveredDay ? (
                        <span>
                          <span className="text-[#B99A63]">{hoveredDay.date}</span> —{" "}
                          {hoveredDay.count} contribution{hoveredDay.count === 1 ? "" : "s"}
                        </span>
                      ) : (
                        <span className="text-[#77797D]">HOVER ANY CELL FOR DATE &amp; COUNT</span>
                      )}
                    </div>
                  </div>

                  <div className="overflow-x-auto pb-2">
                    <div className="inline-flex gap-1">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-1">
                          {week.map((day) => (
                            <button
                              key={day.date}
                              type="button"
                              aria-label={`${day.date}: ${day.count} contributions`}
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              className={`h-3 w-3 transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-[#EEEEEE] ${HEATMAP_PALETTE[Math.min(4, Math.max(0, day.level))]
                                }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Language Distribution (Hover for Exact % + Repo Count) */}
                <div className="grid gap-8 border-t border-[#191919] pt-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.24em] text-[#B9B9B9]">
                        LANGUAGE DISTRIBUTION
                      </span>
                      <span className="font-mono text-[11px] text-[#B99A63]">
                        {hoveredLang
                          ? `${hoveredLang.name}: ${hoveredLang.percentage}% (${hoveredLang.count} repos)`
                          : "HOVER LANGUAGE"}
                      </span>
                    </div>

                    {/* Segmented Interactive Bar with Official Brand Colors */}
                    <div className="mt-4 flex h-2.5 w-full overflow-hidden bg-[#141414]">
                      {(data.languages ?? []).map((lang) => {
                        const hex = LANG_COLOR_MAP[lang.name] || "#B99A63";
                        return (
                          <div
                            key={lang.name}
                            onMouseEnter={() => setHoveredLang(lang)}
                            onMouseLeave={() => setHoveredLang(null)}
                            style={{ width: `${lang.percentage}%`, backgroundColor: hex }}
                            className={`h-full cursor-pointer transition-opacity hover:opacity-100 ${
                              hoveredLang && hoveredLang.name !== lang.name
                                ? "opacity-35"
                                : "opacity-95"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      {(data.languages ?? []).map((lang) => (
                        <div
                          key={lang.name}
                          onMouseEnter={() => setHoveredLang(lang)}
                          onMouseLeave={() => setHoveredLang(null)}
                          className={`chamfer-sm flex cursor-pointer items-center justify-between border px-4 py-2.5 font-mono text-xs transition-colors ${hoveredLang?.name === lang.name
                            ? "border-[#B99A63] bg-[#141414] text-[#EEEEEE]"
                            : "border-[#1E1E1E] bg-[#080808] text-[#B9B9B9]"
                            }`}
                        >
                          <span>{lang.name}</span>
                          <span className="text-[#B99A63]">{lang.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Timeline & Repository Activity */}
                  <div className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => setShowTimeline((prev) => !prev)}
                      className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.24em] text-[#B9B9B9]"
                    >
                      <span>RECENT REPOSITORY TIMELINE</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#B99A63] transition-transform ${showTimeline ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {showTimeline && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 divide-y divide-[#191919] overflow-hidden border border-[#1E1E1E] bg-[#080808]"
                        >
                          {(data.recentRepos ?? []).map((repo) => (
                            <a
                              key={repo.name}
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-[#101010]"
                            >
                              <div>
                                <div className="text-sm font-medium text-[#EEEEEE]">{repo.name}</div>
                                <div className="mt-0.5 font-mono text-[10px] text-[#77797D]">
                                  {repo.language} ·{" "}
                                  {new Date(repo.pushedAt).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </div>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-[#B99A63]" />
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Playable Commit Breakout Language Reactor Game */}
                <CommitBreakoutGame
                  languages={data.languages ?? []}
                  recentCommits={data.totalContributions ?? 296}
                  activeDays={data.activeDays ?? 45}
                />
              </div>
            ) : (
              <div className="space-y-4 py-8">
                <div className="font-mono text-xs tracking-[0.22em] text-[#B99A63]">
                  TELEMETRY FALLBACK
                </div>
                <p className="text-sm text-[#B9B9B9]">
                  {data?.reason || "Unable to fetch live GitHub telemetry from this network."}
                </p>
              </div>
            )}
          </div>
        </ObsidianSurface>
      </div>
    </section>
  );
}
