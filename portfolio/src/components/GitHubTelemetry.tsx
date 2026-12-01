"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import GlitchText from "./GlitchText";
import ObsidianSurface from "./ObsidianSurface";

interface TelemetryData {
  available: boolean;
  reason?: string;
  username: string;
  publicRepos?: number;
  followers?: number;
  totalStars?: number;
  totalForks?: number;
  languages?: { name: string; count: number; percentage: number }[];
  recentRepos?: {
    name: string;
    language: string | null;
    stars: number;
    pushedAt: string;
    url: string;
  }[];
  fetchedAt?: string;
}

function CircularGauge({ label, value, max }: { label: string; value: number; max: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(1, Math.max(0.08, value / max));
  const offset = circumference * (1 - ratio);

  return (
    <div className="flex items-center gap-5 border border-[#1E1E20] bg-[#070708] p-5 chamfer-sm">
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
        <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={radius} stroke="#1B1B1D" strokeWidth="4" fill="none" />
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="#C6A56B"
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="butt"
            fill="none"
          />
        </svg>
        <span className="absolute font-mono text-base font-semibold text-[#F4F4F4]">{value}</span>
      </div>
      <div>
        <div className="font-mono text-[10px] tracking-[0.22em] text-[#777B80]">{label}</div>
        <div className="mt-1 font-mono text-xs text-[#BFC1C3]">VERIFIED LIVE</div>
      </div>
    </div>
  );
}

export default function GitHubTelemetry() {
  const [data, setData] = useState<TelemetryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((json: TelemetryData) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) {
          setData({
            available: false,
            reason: "Unable to query telemetry endpoint.",
            username: "akashyadav1284",
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="telemetry" className="relative z-10 border-t border-[#161618] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-[#C6A56B]">
              <GlitchText text="04 // GITHUB TELEMETRY INSTRUMENT" />
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F4F4] md:text-5xl">
              Live Repository Telemetry
            </h2>
          </div>
          <a
            href="https://github.com/akashyadav1284"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-cursor-label="OPEN"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#BFC1C3] hover:text-[#C6A56B]"
          >
            <span>@AKASHYADAV1284</span>
            <ArrowUpRight className="h-4 w-4 text-[#C6A56B]" />
          </a>
        </div>

        <ObsidianSurface chamfer="lg">
          <div className="p-8 md:p-10">
            {loading ? (
              <div className="py-12 font-mono text-xs tracking-[0.24em] text-[#777B80]">
                SYNCHRONIZING GITHUB TELEMETRY...
              </div>
            ) : data && data.available ? (
              <div className="space-y-10">
                {/* Circular Titanium Gauges */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <CircularGauge
                    label="PUBLIC REPOSITORIES"
                    value={data.publicRepos ?? 0}
                    max={30}
                  />
                  <CircularGauge label="STARS EARNED" value={data.totalStars ?? 0} max={25} />
                  <CircularGauge label="FOLLOWERS" value={data.followers ?? 0} max={25} />
                  <CircularGauge label="REPOSITORY FORKS" value={data.totalForks ?? 0} max={25} />
                </div>

                {/* Horizontal Language Distribution + Recent Activity */}
                <div className="grid gap-8 border-t border-[#1D1D1F] pt-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="font-mono text-[10px] tracking-[0.24em] text-[#777B80]">
                      LANGUAGE DISTRIBUTION (OWN REPOSITORIES)
                    </div>
                    <div className="mt-5 space-y-4">
                      {(data.languages ?? []).map((lang) => (
                        <div key={lang.name}>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                            <span className="text-[#F4F4F4]">{lang.name}</span>
                            <span className="text-[#C6A56B]">{lang.percentage}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-[#151517]">
                            <div
                              className="h-full bg-gradient-to-r from-[#806C4B] via-[#C6A56B] to-[#F4F4F4]"
                              style={{ width: `${lang.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="font-mono text-[10px] tracking-[0.24em] text-[#777B80]">
                      RECENT REPOSITORY SIGNALS
                    </div>
                    <div className="mt-5 divide-y divide-[#1B1B1D] border border-[#1E1E20] bg-[#070708]">
                      {(data.recentRepos ?? []).map((repo) => (
                        <a
                          key={repo.name}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-[#111113]"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#F4F4F4]">{repo.name}</div>
                            <div className="mt-0.5 font-mono text-[10px] text-[#777B80]">
                              {repo.language || "Multi-Language"} · Updated{" "}
                              {new Date(repo.pushedAt).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#C6A56B]" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live Monochrome Contribution Snake */}
                <div className="border-t border-[#1D1D1F] pt-8">
                  <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#777B80]">
                    <span>AUTOMATED CONTRIBUTION SEQUENCE</span>
                    <span>SOURCE: AKASHYADAV1284/OUTPUT</span>
                  </div>
                  <div className="overflow-hidden border border-[#1D1D1F] bg-[#050505] p-2">
                    <img
                      src="https://raw.githubusercontent.com/akashyadav1284/akashyadav1284/output/github-contribution-grid-snake-dark.svg"
                      alt="GitHub Contribution Snake"
                      loading="lazy"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-6">
                <div className="font-mono text-xs tracking-[0.2em] text-[#C6A56B]">
                  TELEMETRY FALLBACK ACTIVE
                </div>
                <p className="max-w-xl text-sm text-[#777B80]">
                  {data?.reason ||
                    "GitHub REST API rate limit reached from this environment. View live verified metrics directly on GitHub."}
                </p>
                <a
                  href="https://github.com/akashyadav1284"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chamfer-sm inline-flex items-center gap-2 border border-[#2C2C2E] bg-[#0D0D0E] px-4 py-2 font-mono text-xs text-[#F4F4F4]"
                >
                  <span>INSPECT GITHUB PROFILE</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A56B]" />
                </a>
              </div>
            )}
          </div>
        </ObsidianSurface>
      </div>
    </section>
  );
}
