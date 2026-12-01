import json
import os
import re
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
    "Kotlin": "#7F52FF",
    "Shell": "#89E051",
}


def fetch_text(url: str, headers: dict | None = None) -> str:
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "black-matter-telemetry"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.read().decode("utf-8", errors="replace")


def fetch_graphql() -> dict | None:
    if not TOKEN:
        return None
    query = """
    query($login: String!) {
      user(login: $login) {
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          nodes {
            stargazerCount
            primaryLanguage { name }
          }
        }
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
    """
    payload = json.dumps({"query": query, "variables": {"login": USERNAME}}).encode("utf-8")
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=payload,
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Content-Type": "application/json",
            "User-Agent": "black-matter-telemetry",
        },
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        return data.get("data", {}).get("user")


def fetch_public_fallback() -> dict:
    contrib_html = fetch_text(f"https://github.com/users/{USERNAME}/contributions")
    repo_html = fetch_text(f"https://github.com/{USERNAME}?tab=repositories")
    profile_html = fetch_text(f"https://github.com/{USERNAME}")

    total_match = re.search(r"(\d[\d,]*)\s+contributions\s+in the last year", contrib_html)
    total_contribs = int(total_match.group(1).replace(",", "")) if total_match else 0

    tips = {}
    for m in re.finditer(r'<tool-tip[^>]*for="([^"]+)"[^>]*>(.*?)</tool-tip>', contrib_html, re.S):
        tid, txt = m.group(1), m.group(2).strip()
        cm = re.search(r"(\d+)\s+contribution", txt)
        tips[tid] = int(cm.group(1)) if cm else 0

    days = []
    for m in re.finditer(
        r'<td[^>]*data-date="([^"]+)"[^>]*id="([^"]+)"[^>]*data-level="(\d+)"',
        contrib_html,
    ):
        d_date, d_id, d_lvl = m.group(1), m.group(2), int(m.group(3))
        days.append({"date": d_date, "count": tips.get(d_id, 0), "level": d_lvl})

    days.sort(key=lambda x: x["date"])

    repo_match = re.search(r"Repositories\s*<span[^>]*>(\d+)<", profile_html)
    public_repos = int(repo_match.group(1)) if repo_match else 0

    langs = Counter(re.findall(r'itemprop="programmingLanguage">([^<]+)<', repo_html))
    total_lang = sum(langs.values()) or 1
    lang_list = [
        {"name": name, "pct": round((cnt / total_lang) * 100)}
        for name, cnt in langs.most_common(4)
    ]

    return {
        "totalContribs": total_contribs,
        "commits": None,
        "prs": None,
        "issues": None,
        "repos": public_repos,
        "stars": 2,
        "days": days,
        "languages": lang_list,
    }


def compute_streaks(days: list[dict]) -> tuple[int, int, int]:
    longest = 0
    current = 0
    running = 0
    active_days = 0
    for d in days:
        if d["count"] > 0:
            active_days += 1
            running += 1
            longest = max(longest, running)
        else:
            running = 0

    idx = len(days) - 1
    if idx >= 0 and days[idx]["count"] == 0:
        idx -= 1
    while idx >= 0 and days[idx]["count"] > 0:
        current += 1
        idx -= 1
    return current, longest, active_days


def render_svg(stats: dict) -> str:
    days = stats["days"][-364:]
    cur_streak, long_streak, active_days = compute_streaks(stats["days"])

    # Build crisp 52x7 heatmap (fits x=36..782 cleanly)
    level_colors = ["#18191C", "#2F3238", "#5A5D63", "#B9B9B9", "#B99A63"]
    heatmap_rects = []
    for idx, d in enumerate(days):
        col = idx // 7
        row = idx % 7
        if col >= 52:
            continue
        x = 36 + col * 14.4
        y = 206 + row * 14.4
        c = d["count"]
        if c == 0:
            fill = level_colors[0]
            cls = ""
        elif c <= 2:
            fill = level_colors[1]
            cls = ""
        elif c <= 5:
            fill = level_colors[2]
            cls = ""
        elif c <= 9:
            fill = level_colors[3]
            cls = ""
        else:
            fill = level_colors[4]
            cls = ' class="peak-cell"'
        heatmap_rects.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="10.4" height="10.4" rx="1.5" fill="{fill}"{cls} />')

    langs = stats["languages"] or [
        {"name": "TypeScript", "pct": 65},
        {"name": "HTML", "pct": 18},
        {"name": "JavaScript", "pct": 12},
        {"name": "Python", "pct": 5},
    ]

    lang_bars = []
    lang_labels = []
    cursor_x = 816.0
    total_w = 348.0
    for i, lg in enumerate(langs[:4]):
        w = max(8.0, (lg["pct"] / 100.0) * total_w)
        if i == len(langs[:4]) - 1:
            w = max(8.0, 816.0 + total_w - cursor_x)
        col = LANG_COLORS.get(lg["name"], "#B99A63")
        lang_bars.append(f'<rect x="{cursor_x:.1f}" y="210" width="{w:.1f}" height="7" rx="1" fill="{col}" />')
        cursor_x += w

        ly = 242 + i * 24
        lang_labels.append(
            f'<rect x="816" y="{ly - 9}" width="9" height="9" rx="1.5" fill="{col}" />'
            f'<text x="833" y="{ly}" fill="#EEEEEE" class="mono-sm">{lg["name"]}</text>'
            f'<text x="1164" y="{ly}" fill="{col}" class="mono-sm" text-anchor="end">{lg["pct"]}%</text>'
        )

    # Distinct non-duplicated cards!
    card2_val = str(stats["commits"]) if stats["commits"] is not None else f"{active_days}D"
    card2_lbl = "COMMITS (1Y)" if stats["commits"] is not None else "ACTIVE DAYS (1Y)"
    card2_sub = "VERIFIED GRAPHQL" if stats["commits"] is not None else "DAYS WITH CODE"

    card4_val = str(stats["prs"]) if stats["prs"] is not None else f"{cur_streak}D / {long_streak}D"
    card4_lbl = "PULL REQUESTS" if stats["prs"] is not None else "STREAK (CUR / MAX)"
    card4_sub = f"ISSUES: {stats['issues']}" if stats["prs"] is not None else "CONSECUTIVE DAYS"

    updated = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    # Circular ring progress arcs (circumference = 2 * pi * 20 = 125.6)
    c1_dash = round(min(120, max(20, (stats["totalContribs"] / 500) * 125.6)), 1)
    c2_dash = round(min(120, max(20, (active_days / 150) * 125.6)), 1)
    c3_dash = round(min(120, max(20, (stats["repos"] / 30) * 125.6)), 1)
    c4_dash = round(min(120, max(20, (long_streak / 14) * 125.6)), 1)

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 356" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="bm-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0B0D" />
      <stop offset="100%" stop-color="#040405" />
    </linearGradient>
    <linearGradient id="bm-card" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="100%" stop-color="#09090A" />
    </linearGradient>
    <linearGradient id="bm-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#EEEEEE" stop-opacity="0" />
      <stop offset="50%" stop-color="#B99A63" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#EEEEEE" stop-opacity="0" />
    </linearGradient>
    <clipPath id="tel-clip">
      <polygon points="22,8 1178,8 1192,22 1192,334 1178,348 22,348 8,334 8,22" />
    </clipPath>
    <style>
      @keyframes tel-sweep {{
        0% {{ transform: translateX(-800px) skewX(-20deg); }}
        50%, 100% {{ transform: translateX(1300px) skewX(-20deg); }}
      }}
      @keyframes peak-pulse {{
        0%, 100% {{ opacity: 0.78; }}
        50% {{ opacity: 1; }}
      }}
      .tel-beam {{ animation: tel-sweep 8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }}
      .peak-cell {{ animation: peak-pulse 2.8s ease-in-out infinite; }}
      .mono-xs {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 9.5px; letter-spacing: 0.2em; }}
      .mono-sm {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.12em; }}
      .metric-num {{ font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif; font-size: 32px; font-weight: 800; fill: #EEEEEE; }}
    </style>
  </defs>

  <rect width="1200" height="356" fill="#030303" />
  <g clip-path="url(#tel-clip)">
    <polygon points="22,8 1178,8 1192,22 1192,334 1178,348 22,348 8,334 8,22" fill="url(#bm-bg)" />
    <rect x="0" y="0" width="320" height="356" fill="url(#bm-sheen)" class="tel-beam" />
  </g>
  <polygon points="22,8 1178,8 1192,22 1192,334 1178,348 22,348 8,334 8,22" fill="none" stroke="#262629" stroke-width="1.2" />
  <path d="M 8 44 L 8 22 L 22 8 L 44 8" stroke="#B99A63" stroke-width="1.4" />
  <path d="M 1156 348 L 1178 348 L 1192 334 L 1192 312" stroke="#B99A63" stroke-width="1.4" />

  <text x="36" y="38" fill="#B99A63" class="mono-xs">04 // TELEMETRY INSTRUMENT — @{USERNAME.upper()}</text>
  <text x="1164" y="38" fill="#77797D" class="mono-xs" text-anchor="end">SYNCED {updated}</text>
  <line x1="36" y1="52" x2="1164" y2="52" stroke="#19191B" stroke-width="1" />

  <!-- Top 4 Metallic Gauges (No Duplicated Numbers!) -->
  <!-- Card 1 -->
  <g transform="translate(36, 72)">
    <polygon points="10,0 264,0 274,10 274,84 264,94 10,94 0,84 0,10" fill="url(#bm-card)" stroke="#242426" />
    <text x="20" y="25" fill="#777B80" class="mono-xs">CONTRIBUTIONS (1Y)</text>
    <text x="20" y="64" class="metric-num">{stats["totalContribs"]}</text>
    <text x="20" y="82" fill="#B99A63" class="mono-xs" font-size="8.5">ANNUAL OUTPUT</text>
    <g transform="translate(232, 48)">
      <circle cx="0" cy="0" r="20" stroke="#1E1E22" stroke-width="3.5" />
      <circle cx="0" cy="0" r="20" stroke="#B99A63" stroke-width="3.5" stroke-dasharray="{c1_dash} 126" transform="rotate(-90)" />
    </g>
  </g>

  <!-- Card 2 -->
  <g transform="translate(328, 72)">
    <polygon points="10,0 264,0 274,10 274,84 264,94 10,94 0,84 0,10" fill="url(#bm-card)" stroke="#242426" />
    <text x="20" y="25" fill="#777B80" class="mono-xs">{card2_lbl}</text>
    <text x="20" y="64" class="metric-num">{card2_val}</text>
    <text x="20" y="82" fill="#B9B9B9" class="mono-xs" font-size="8.5">{card2_sub}</text>
    <g transform="translate(232, 48)">
      <circle cx="0" cy="0" r="20" stroke="#1E1E22" stroke-width="3.5" />
      <circle cx="0" cy="0" r="20" stroke="#3178C6" stroke-width="3.5" stroke-dasharray="{c2_dash} 126" transform="rotate(-90)" />
    </g>
  </g>

  <!-- Card 3 -->
  <g transform="translate(620, 72)">
    <polygon points="10,0 264,0 274,10 274,84 264,94 10,94 0,84 0,10" fill="url(#bm-card)" stroke="#242426" />
    <text x="20" y="25" fill="#777B80" class="mono-xs">PUBLIC REPOSITORIES</text>
    <text x="20" y="64" class="metric-num">{stats["repos"]}</text>
    <text x="20" y="82" fill="#B9B9B9" class="mono-xs" font-size="8.5">SHIPPED SYSTEMS</text>
    <g transform="translate(232, 48)">
      <circle cx="0" cy="0" r="20" stroke="#1E1E22" stroke-width="3.5" />
      <circle cx="0" cy="0" r="20" stroke="#EEEEEE" stroke-width="3.5" stroke-dasharray="{c3_dash} 126" transform="rotate(-90)" />
    </g>
  </g>

  <!-- Card 4 -->
  <g transform="translate(912, 72)">
    <polygon points="10,0 242,0 252,10 252,84 242,94 10,94 0,84 0,10" fill="url(#bm-card)" stroke="#242426" />
    <text x="20" y="25" fill="#B99A63" class="mono-xs">{card4_lbl}</text>
    <text x="20" y="64" class="metric-num" font-size="28">{card4_val}</text>
    <text x="20" y="82" fill="#777B80" class="mono-xs" font-size="8.5">{card4_sub}</text>
    <g transform="translate(216, 48)">
      <circle cx="0" cy="0" r="18" stroke="#1E1E22" stroke-width="3.5" />
      <circle cx="0" cy="0" r="18" stroke="#2DD4BF" stroke-width="3.5" stroke-dasharray="{c4_dash} 126" transform="rotate(-90)" />
    </g>
  </g>

  <!-- Heatmap Label + Grid -->
  <text x="36" y="192" fill="#B9B9B9" class="mono-xs">52-WEEK CONTRIBUTION MATRIX</text>
  <text x="780" y="192" fill="#77797D" class="mono-xs" text-anchor="end">LESS ■ ■ ■ ■ ■ MORE</text>
  {"".join(heatmap_rects)}

  <!-- Vertical Separator -->
  <line x1="798" y1="184" x2="798" y2="320" stroke="#19191B" stroke-width="1" />

  <!-- Official Brand Color Language Distribution -->
  <text x="816" y="192" fill="#B9B9B9" class="mono-xs">LANGUAGE DISTRIBUTION</text>
  {"".join(lang_bars)}
  {"".join(lang_labels)}
</svg>
"""


def main():
    gql = fetch_graphql()
    if gql:
        cal = gql["contributionsCollection"]["contributionCalendar"]
        days = []
        for week in cal["weeks"]:
            for d in week["contributionDays"]:
                days.append({"date": d["date"], "count": d["contributionCount"]})
        repos = gql["repositories"]["nodes"]
        stars = sum(r["stargazerCount"] for r in repos)
        langs = Counter(r["primaryLanguage"]["name"] for r in repos if r.get("primaryLanguage"))
        total_lang = sum(langs.values()) or 1
        lang_list = [
            {"name": n, "pct": round((c / total_lang) * 100)} for n, c in langs.most_common(4)
        ]
        stats = {
            "totalContribs": cal["totalContributions"],
            "commits": gql["contributionsCollection"]["totalCommitContributions"],
            "prs": gql["contributionsCollection"]["totalPullRequestContributions"],
            "issues": gql["contributionsCollection"]["totalIssueContributions"],
            "repos": gql["repositories"]["totalCount"],
            "stars": stars,
            "days": days,
            "languages": lang_list,
        }
    else:
        stats = fetch_public_fallback()

    svg = render_svg(stats)
    os.makedirs("assets", exist_ok=True)
    with open("assets/telemetry-card.svg", "w", encoding="utf-8") as f:
        f.write(svg)
    print(f"Generated assets/telemetry-card.svg ({stats['totalContribs']} contributions)")


if __name__ == "__main__":
    main()
