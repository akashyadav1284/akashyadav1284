import json
import os
import re
import urllib.request
from collections import Counter
from datetime import datetime, timezone

USERNAME = os.environ.get("GITHUB_USERNAME", "akashyadav1284")
TOKEN = os.environ.get("GITHUB_TOKEN", "")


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

    # Map tooltip IDs to counts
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


def compute_streaks(days: list[dict]) -> tuple[int, int]:
    longest = 0
    current = 0
    running = 0
    for d in days:
        if d["count"] > 0:
            running += 1
            longest = max(longest, running)
        else:
            running = 0

    # Current streak from latest day backwards (allow today being 0 if yesterday > 0)
    idx = len(days) - 1
    if idx >= 0 and days[idx]["count"] == 0:
        idx -= 1
    while idx >= 0 and days[idx]["count"] > 0:
        current += 1
        idx -= 1
    return current, longest


def render_svg(stats: dict) -> str:
    days = stats["days"][-364:]
    cur_streak, long_streak = compute_streaks(stats["days"])

    # Build 52x7 heatmap rects (Black Matter palette)
    level_colors = ["#141414", "#2B2B2B", "#5E5E5E", "#B9B9B9", "#B99A63"]
    heatmap_rects = []
    for idx, d in enumerate(days):
        col = idx // 7
        row = idx % 7
        if col >= 52:
            continue
        x = 36 + col * 14.5
        y = 194 + row * 14.5
        c = d["count"]
        if c == 0:
            fill = level_colors[0]
        elif c <= 2:
            fill = level_colors[1]
        elif c <= 5:
            fill = level_colors[2]
        elif c <= 9:
            fill = level_colors[3]
        else:
            fill = level_colors[4]
        heatmap_rects.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="10.5" height="10.5" fill="{fill}" />')

    # Language bar segments
    langs = stats["languages"] or [{"name": "TypeScript", "pct": 65}, {"name": "HTML", "pct": 18}, {"name": "JavaScript", "pct": 12}, {"name": "Python", "pct": 5}]
    bar_colors = ["#EEEEEE", "#B99A63", "#B9B9B9", "#555555"]
    lang_bars = []
    lang_labels = []
    cursor_x = 820.0
    total_w = 340.0
    for i, lg in enumerate(langs[:4]):
        w = max(8.0, (lg["pct"] / 100.0) * total_w)
        if i == len(langs[:4]) - 1:
            w = max(8.0, 820.0 + total_w - cursor_x)
        col = bar_colors[i % len(bar_colors)]
        lang_bars.append(f'<rect x="{cursor_x:.1f}" y="200" width="{w:.1f}" height="6" fill="{col}" />')
        cursor_x += w

        ly = 230 + i * 22
        lang_labels.append(
            f'<rect x="820" y="{ly - 8}" width="8" height="8" fill="{col}" />'
            f'<text x="836" y="{ly}" fill="#EEEEEE" class="mono-sm">{lg["name"]}</text>'
            f'<text x="1160" y="{ly}" fill="#B99A63" class="mono-sm" text-anchor="end">{lg["pct"]}%</text>'
        )

    commits_val = str(stats["commits"]) if stats["commits"] is not None else f"{stats['totalContribs']}"
    commits_lbl = "COMMITS (1Y)" if stats["commits"] is not None else "ACTIVE PULSES"
    prs_val = str(stats["prs"]) if stats["prs"] is not None else f"{long_streak}D"
    prs_lbl = "PULL REQUESTS" if stats["prs"] is not None else "LONGEST STREAK"

    updated = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 340" width="100%" height="100%" fill="none">
  <defs>
    <linearGradient id="bm-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080808" />
      <stop offset="100%" stop-color="#030303" />
    </linearGradient>
    <style>
      .mono-xs {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 9.5px; letter-spacing: 0.2em; }}
      .mono-sm {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.14em; }}
      .metric-num {{ font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif; font-size: 36px; font-weight: 700; fill: #EEEEEE; }}
    </style>
  </defs>

  <rect width="1200" height="340" fill="#030303" />
  <polygon points="22,8 1178,8 1192,22 1192,318 1178,332 22,332 8,318 8,22" fill="url(#bm-bg)" stroke="#242424" stroke-width="1" />
  <path d="M 8 44 L 8 22 L 22 8 L 44 8" stroke="#B99A63" stroke-width="1.2" />
  <path d="M 1156 332 L 1178 332 L 1192 318 L 1192 296" stroke="#B99A63" stroke-width="1.2" />

  <text x="36" y="38" fill="#B99A63" class="mono-xs">TELEMETRY INSTRUMENT // @{USERNAME.upper()}</text>
  <text x="1164" y="38" fill="#6E7074" class="mono-xs" text-anchor="end">SYNCED {updated}</text>
  <line x1="36" y1="52" x2="1164" y2="52" stroke="#191919" stroke-width="1" />

  <!-- Top 4 Metallic Metrics -->
  <g transform="translate(36, 76)">
    <polygon points="10,0 264,0 274,10 274,78 264,88 10,88 0,78 0,10" fill="#101010" stroke="#1E1E1E" />
    <text x="20" y="26" fill="#777B80" class="mono-xs">CONTRIBUTIONS (1Y)</text>
    <text x="20" y="68" class="metric-num">{stats["totalContribs"]}</text>
  </g>
  <g transform="translate(328, 76)">
    <polygon points="10,0 264,0 274,10 274,78 264,88 10,88 0,78 0,10" fill="#101010" stroke="#1E1E1E" />
    <text x="20" y="26" fill="#777B80" class="mono-xs">{commits_lbl}</text>
    <text x="20" y="68" class="metric-num">{commits_val}</text>
  </g>
  <g transform="translate(620, 76)">
    <polygon points="10,0 264,0 274,10 274,78 264,88 10,88 0,78 0,10" fill="#101010" stroke="#1E1E1E" />
    <text x="20" y="26" fill="#777B80" class="mono-xs">PUBLIC REPOSITORIES</text>
    <text x="20" y="68" class="metric-num">{stats["repos"]}</text>
  </g>
  <g transform="translate(912, 76)">
    <polygon points="10,0 242,0 252,10 252,78 242,88 10,88 0,78 0,10" fill="#101010" stroke="#1E1E1E" />
    <text x="20" y="26" fill="#B99A63" class="mono-xs">{prs_lbl}</text>
    <text x="20" y="68" class="metric-num">{prs_val}</text>
  </g>

  <!-- Heatmap Label + Grid -->
  <text x="36" y="184" fill="#B9B9B9" class="mono-xs">CONTRIBUTION HEATMAP (52 WEEKS · CURRENT STREAK {cur_streak}D)</text>
  {"".join(heatmap_rects)}

  <!-- Language Distribution -->
  <text x="820" y="184" fill="#B9B9B9" class="mono-xs">LANGUAGE DISTRIBUTION</text>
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
