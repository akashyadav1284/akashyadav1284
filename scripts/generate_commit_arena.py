import html
import json
import os
import re
import subprocess
import urllib.request
from collections import Counter
from datetime import datetime, timezone

USERNAME = os.environ.get("GITHUB_USERNAME", "akashyadav1284")
TOKEN = os.environ.get("GITHUB_TOKEN", "")

LANG_COLORS = {
    "TypeScript": "#3178C6",
    "JavaScript": "#F7DF1E",
    "Python": "#3776AB",
    "HTML": "#E34F26",
    "CSS": "#264DE4",
    "C++": "#00599C",
    "C": "#A8B9CC",
    "Docs/Config": "#B99A63",
}

EXT_TO_LANG = {
    ".ts": "TypeScript",
    ".tsx": "TypeScript",
    ".js": "JavaScript",
    ".jsx": "JavaScript",
    ".mjs": "JavaScript",
    ".py": "Python",
    ".html": "HTML",
    ".svg": "HTML",
    ".css": "CSS",
    ".cpp": "C++",
    ".cc": "C++",
    ".c": "C",
    ".ino": "C++",
    ".md": "Docs/Config",
    ".yml": "Docs/Config",
    ".yaml": "Docs/Config",
}


def fetch_text(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "black-matter-commit-arena"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.read().decode("utf-8", errors="replace")


def get_recent_local_commits() -> list[dict]:
    try:
        out = subprocess.check_output(
            ["git", "log", "-n", "6", "--name-only", "--pretty=format:@@%h|%s"],
            text=True,
            stderr=subprocess.DEVNULL,
        )
    except Exception:
        return []

    commits = []
    current = None
    for line in out.splitlines():
        if line.startswith("@@"):
            if current:
                commits.append(current)
            parts = line[2:].split("|", 1)
            current = {"sha": parts[0], "msg": parts[1] if len(parts) > 1 else "", "files": []}
        elif line.strip() and current is not None:
            current["files"].append(line.strip())
    if current:
        commits.append(current)

    for c in commits:
        lang_counts = Counter()
        for f in c["files"]:
            _, ext = os.path.splitext(f.lower())
            lang = EXT_TO_LANG.get(ext, "Docs/Config")
            lang_counts[lang] += 1
        dominant = lang_counts.most_common(1)[0][0] if lang_counts else "Docs/Config"
        c["lang"] = dominant
        c["color"] = LANG_COLORS.get(dominant, "#B99A63")
    return commits


def get_github_data() -> dict:
    # Languages across all public repos + recent contribution count for size scaling
    repo_html = fetch_text(f"https://github.com/{USERNAME}?tab=repositories")
    contrib_html = fetch_text(f"https://github.com/users/{USERNAME}/contributions")

    langs = Counter(re.findall(r'itemprop="programmingLanguage">([^<]+)<', repo_html))
    # Ensure core stack languages are represented if any repo lacks primary tag
    if "C++" not in langs:
        langs["C++"] = 1
    if "CSS" not in langs:
        langs["CSS"] = 1

    total = sum(langs.values()) or 1
    lang_items = []
    for name, cnt in langs.most_common(6):
        pct = max(6, round((cnt / total) * 100))
        lang_items.append({
            "name": name,
            "count": cnt,
            "pct": pct,
            "color": LANG_COLORS.get(name, "#B99A63"),
        })

    # Parse last 14 days contribution sum to drive energy orb & paddle size
    tips = {}
    for m in re.finditer(r'<tool-tip[^>]*for="([^"]+)"[^>]*>(.*?)</tool-tip>', contrib_html, re.S):
        tid, txt = m.group(1), m.group(2).strip()
        cm = re.search(r"(\d+)\s+contribution", txt)
        tips[tid] = int(cm.group(1)) if cm else 0

    days = []
    for m in re.finditer(
        r'<td[^>]*data-date="([^"]+)"[^>]*id="([^"]+)"',
        contrib_html,
    ):
        days.append((m.group(1), tips.get(m.group(2), 0)))
    days.sort(key=lambda x: x[0])

    recent_14d = sum(c for _, c in days[-14:])
    total_match = re.search(r"(\d[\d,]*)\s+contributions\s+in the last year", contrib_html)
    total_1y = int(total_match.group(1).replace(",", "")) if total_match else 0

    return {
        "languages": lang_items,
        "recent14d": recent_14d,
        "total1y": total_1y,
    }


def render_arena_svg(gh: dict, commits: list[dict]) -> str:
    langs = gh["languages"]
    recent_14d = max(1, gh["recent14d"])
    latest = commits[0] if commits else {"sha": "HEAD", "lang": "TypeScript", "color": "#3178C6"}
    active_color = latest["color"]
    active_lang = latest["lang"]

    # Size Scaling directly effected by recent commits & language share!
    orb_radius = round(min(17.0, 9.0 + (recent_14d * 0.22)), 1)
    paddle_w = round(min(240.0, 145.0 + (recent_14d * 2.6)), 1)
    trace_stroke = round(min(4.0, 1.8 + (recent_14d * 0.06)), 2)

    # Distribute language bricks across top arena (x=40..1160) proportionally to language weight!
    arena_left = 42.0
    arena_w = 1116.0
    gap = 10.0
    total_pct = sum(l["pct"] for l in langs) or 100
    avail_w = arena_w - gap * (len(langs) - 1)

    brick_svg = []
    bx = arena_left
    brick_centers = []
    for i, lg in enumerate(langs):
        bw = (lg["pct"] / total_pct) * avail_w
        if i == len(langs) - 1:
            bw = (arena_left + arena_w) - bx
        bh = round(28 + (lg["pct"] / 100.0) * 26, 1)  # Height ALSO scales with language size!
        col = lg["color"]
        safe_name = html.escape(lg["name"].upper())
        center_x = bx + bw / 2
        center_y = 84 + bh / 2
        brick_centers.append((center_x, center_y, col, lg["name"]))

        brick_svg.append(
            f'<g class="brick brick-{i}">'
            f'<rect x="{bx:.1f}" y="84" width="{bw:.1f}" height="{bh:.1f}" rx="4" fill="{col}" fill-opacity="0.16" stroke="{col}" stroke-width="1.6" />'
            f'<line x1="{bx + 6:.1f}" y1="85" x2="{bx + bw - 6:.1f}" y2="85" stroke="{col}" stroke-width="2.4" />'
            f'<text x="{center_x:.1f}" y="{84 + bh / 2 + 4:.1f}" fill="#EEEEEE" class="brick-txt" text-anchor="middle">{safe_name} · {lg["pct"]}%</text>'
            f'</g>'
        )
        bx += bw + gap

    # Build commit trace path connecting recent commits -> language targets -> paddle
    trace_pts = []
    commit_nodes = []
    num_c = max(1, len(commits[:5]))
    for idx, c in enumerate(commits[:5]):
        tx = 180 + idx * 210
        ty = 215 + (idx % 2) * 32 - (idx * 6)
        trace_pts.append(f"{tx},{ty}")
        commit_nodes.append(
            f'<circle cx="{tx}" cy="{ty}" r="4.5" fill="{c["color"]}" stroke="#030303" stroke-width="1.5" />'
            f'<text x="{tx}" y="{ty - 11}" fill="{c["color"]}" class="sha-txt" text-anchor="middle">{html.escape(c["sha"])} ({html.escape(c["lang"])})</text>'
        )

    # Connect trace path cleanly across arena
    if len(trace_pts) >= 2:
        trace_d = "M " + " L ".join(trace_pts)
    else:
        trace_d = "M 180,220 L 600,190 L 1020,220"

    # Keyframe bounce waypoints for the Reactor Energy Orb between Paddle & Language Bricks
    p0_x, p0_y = int(brick_centers[0][0]) if brick_centers else 200, 145
    p1_x = int(brick_centers[min(1, len(brick_centers) - 1)][0]) if brick_centers else 540
    p2_x = int(brick_centers[min(2, len(brick_centers) - 1)][0]) if brick_centers else 880
    p3_x = int(brick_centers[-1][0]) if brick_centers else 1040

    updated = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 368" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="arena-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0B0D" />
      <stop offset="100%" stop-color="#040405" />
    </linearGradient>
    <filter id="orb-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <clipPath id="arena-clip">
      <polygon points="22,8 1178,8 1192,22 1192,346 1178,360 22,360 8,346 8,22" />
    </clipPath>
    <style>
      @keyframes orb-play {{
        0%   {{ transform: translate({p0_x}px, 286px); }}
        20%  {{ transform: translate({p1_x}px, 146px); }}
        42%  {{ transform: translate(600px, 286px); }}
        62%  {{ transform: translate({p2_x}px, 146px); }}
        80%  {{ transform: translate({p3_x}px, 286px); }}
        92%  {{ transform: translate({p0_x}px, 146px); }}
        100% {{ transform: translate({p0_x}px, 286px); }}
      }}
      @keyframes paddle-slide {{
        0%   {{ transform: translateX({max(45, p0_x - int(paddle_w / 2))}px); }}
        42%  {{ transform: translateX({int(600 - paddle_w / 2)}px); }}
        80%  {{ transform: translateX({min(int(1155 - paddle_w), p3_x - int(paddle_w / 2))}px); }}
        100% {{ transform: translateX({max(45, p0_x - int(paddle_w / 2))}px); }}
      }}
      @keyframes trace-flow {{
        0%   {{ stroke-dashoffset: 1200; }}
        100% {{ stroke-dashoffset: 0; }}
      }}
      @keyframes brick-hit {{
        0%, 100% {{ opacity: 0.85; }}
        50% {{ opacity: 1; }}
      }}
      .reactor-orb {{ animation: orb-play 7.2s linear infinite; }}
      .laser-paddle {{ animation: paddle-slide 7.2s ease-in-out infinite; }}
      .commit-trace {{ stroke-dasharray: 12 6; animation: trace-flow 16s linear infinite; }}
      .brick {{ animation: brick-hit 3.2s ease-in-out infinite; }}
      .hud-xs {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 9.5px; letter-spacing: 0.2em; }}
      .brick-txt {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; }}
      .sha-txt {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 9px; letter-spacing: 0.12em; }}
    </style>
  </defs>

  <rect width="1200" height="368" fill="#030303" />
  <g clip-path="url(#arena-clip)">
    <polygon points="22,8 1178,8 1192,22 1192,346 1178,360 22,360 8,346 8,22" fill="url(#arena-bg)" />
  </g>
  <polygon points="22,8 1178,8 1192,22 1192,346 1178,360 22,360 8,346 8,22" fill="none" stroke="#262629" stroke-width="1.2" />
  <path d="M 8 44 L 8 22 L 22 8 L 44 8" stroke="{active_color}" stroke-width="1.6" />
  <path d="M 1156 360 L 1178 360 L 1192 346 L 1192 324" stroke="{active_color}" stroke-width="1.6" />

  <!-- Top Telemetry Header -->
  <text x="36" y="38" fill="{active_color}" class="hud-xs">COMMIT BREAKOUT // LANGUAGE REACTOR ARENA</text>
  <text x="1164" y="38" fill="#B9B9B9" class="hud-xs" text-anchor="end">LAST COMMIT: {html.escape(latest["sha"])} ({html.escape(active_lang.upper())}) · {updated}</text>
  <line x1="36" y1="52" x2="1164" y2="52" stroke="#19191B" stroke-width="1" />

  <!-- Dynamic Language Bricks (Width & Height scaled by Real Language Usage) -->
  {"".join(brick_svg)}

  <!-- Live Commit Trajectory Trace (Colored by Latest Commit, Thickness by Commit Volume) -->
  <path d="{trace_d}" stroke="{active_color}" stroke-opacity="0.55" stroke-width="{trace_stroke}" class="commit-trace" />
  {"".join(commit_nodes)}

  <!-- Animated Reactor Orb (Color = Latest Commit Language, Size = 14D Commit Intensity) -->
  <g class="reactor-orb" filter="url(#orb-glow)">
    <circle cx="0" cy="0" r="{orb_radius}" fill="{active_color}" />
    <circle cx="0" cy="0" r="{round(orb_radius * 0.45, 1)}" fill="#EEEEEE" />
  </g>

  <!-- Animated Sliding Metallic Paddle (Width scaled by Recent Commits) -->
  <g transform="translate(0, 298)">
    <g class="laser-paddle">
      <rect x="0" y="0" width="{paddle_w}" height="9" rx="4.5" fill="#18181B" stroke="{active_color}" stroke-width="1.8" />
      <rect x="12" y="2.5" width="{paddle_w - 24}" height="4" rx="2" fill="{active_color}" opacity="0.85" />
    </g>
  </g>

  <!-- Bottom Size & Color Telemetry Readout -->
  <line x1="36" y1="326" x2="1164" y2="326" stroke="#19191B" stroke-width="1" />
  <text x="36" y="346" fill="#77797D" class="hud-xs">ACTIVE COLOR: {active_color} ({html.escape(active_lang.upper())})</text>
  <text x="600" y="346" fill="#B99A63" class="hud-xs" text-anchor="middle">14D COMMITS: {recent_14d} · ORB RADIUS: {orb_radius}PX · PADDLE: {paddle_w}PX</text>
  <text x="1164" y="346" fill="#77797D" class="hud-xs" text-anchor="end">AUTO-TRACED ON COMMIT</text>
</svg>
"""


def main():
    gh = get_github_data()
    commits = get_recent_local_commits()
    svg = render_arena_svg(gh, commits)
    os.makedirs("assets", exist_ok=True)
    with open("assets/commit-arena.svg", "w", encoding="utf-8") as f:
        f.write(svg)
    latest = commits[0] if commits else {"sha": "HEAD", "lang": "Unknown", "color": "#B99A63"}
    print(f"Generated assets/commit-arena.svg (color={latest['color']} [{latest['lang']}], 14d={gh['recent14d']})")


if __name__ == "__main__":
    main()
