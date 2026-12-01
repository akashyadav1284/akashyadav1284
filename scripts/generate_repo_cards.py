import html
import os

REPOS = [
    {
        "slug": "ai-anomaly",
        "num": "01",
        "title": "AI-ANOMALY",
        "tag": "IOT ML TELEMETRY",
        "stack": "FASTAPI · REACT · ESP32",
        "status": "LIVE",
        "accent": "#009688",
        "delay": "0.0s",
        "icon": '<path d="M22 44 L31 44 L36 28 L42 54 L48 38 L53 44 L62 44" stroke="#2DD4BF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="28" r="2.6" fill="#B99A63"/>',
    },
    {
        "slug": "darktrace",
        "num": "02",
        "title": "DARKTRACE",
        "tag": "AI SOC DEFENSE",
        "stack": "NEXT.JS · FLASK · ML",
        "status": "PUBLIC",
        "accent": "#E11D48",
        "delay": "0.14s",
        "icon": '<path d="M42 24 L56 30 V42 C56 51 49 57 42 60 C35 57 28 51 28 42 V30 Z" fill="#E11D48" fill-opacity="0.18" stroke="#FB7185" stroke-width="1.8"/><circle cx="42" cy="41" r="4" fill="#EEEEEE"/>',
    },
    {
        "slug": "fleetcargex",
        "num": "03",
        "title": "FLEETCARGEX",
        "tag": "CARGO LOGISTICS",
        "stack": "NEXT.JS · NODE · SOCKET",
        "status": "PRIVATE",
        "accent": "#B99A63",
        "delay": "0.28s",
        "icon": '<polygon points="42,24 58,33 58,51 42,60 26,51 26,33" fill="#B99A63" fill-opacity="0.18" stroke="#B99A63" stroke-width="1.8"/><path d="M26 33 L42 42 L58 33 M42 42 V60" stroke="#EEEEEE" stroke-width="1.4"/>',
    },
    {
        "slug": "crest",
        "num": "04",
        "title": "CREST 3D",
        "tag": "WEBGL MISSION UI",
        "stack": "THREE.JS · GSAP · NEXT",
        "status": "PUBLIC",
        "accent": "#F59E0B",
        "delay": "0.42s",
        "icon": '<polygon points="42,24 58,54 26,54" fill="#F59E0B" fill-opacity="0.16" stroke="#FBBF24" stroke-width="1.8"/><polygon points="42,33 51,50 33,50" stroke="#EEEEEE" stroke-width="1.3" fill="none"/>',
    },
    {
        "slug": "campus-super-hub",
        "num": "05",
        "title": "CAMPUS HUB",
        "tag": "STUDENT AI SUITE",
        "stack": "FASTAPI · MYSQL · JS",
        "status": "PUBLIC",
        "accent": "#3B82F6",
        "delay": "0.56s",
        "icon": '<rect x="27" y="28" width="30" height="24" rx="4" fill="#3B82F6" fill-opacity="0.18" stroke="#60A5FA" stroke-width="1.8"/><path d="M27 32 L42 42 L57 32" stroke="#EEEEEE" stroke-width="1.5" fill="none"/>',
    },
    {
        "slug": "crashsense-ai",
        "num": "06",
        "title": "CRASHSENSE AI",
        "tag": "ML DRIFT LAB",
        "stack": "FASTAPI · XGB · NEXT 15",
        "status": "PUBLIC",
        "accent": "#10B981",
        "delay": "0.70s",
        "icon": '<rect x="29" y="42" width="5" height="14" fill="#34D399"/><rect x="39" y="34" width="5" height="22" fill="#EEEEEE"/><rect x="49" y="26" width="5" height="30" fill="#B99A63"/>',
    },
    {
        "slug": "wavechat",
        "num": "07",
        "title": "WAVECHAT",
        "tag": "REALTIME CHAT",
        "stack": "REACT · WEBSOCKET",
        "status": "LIVE",
        "accent": "#38BDF8",
        "delay": "0.84s",
        "icon": '<path d="M26 39 C30 31, 35 31, 39 39 C43 47, 48 47, 52 39 C54 35, 56 35, 58 39" stroke="#38BDF8" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="42" cy="48" r="2.2" fill="#EEEEEE"/>',
    },
    {
        "slug": "portfolio",
        "num": "08",
        "title": "PORTFOLIO",
        "tag": "3D WEBGL PORTAL",
        "stack": "NEXT.JS · R3F · MONGO",
        "status": "LIVE",
        "accent": "#EEEEEE",
        "delay": "0.98s",
        "icon": '<circle cx="42" cy="42" r="14" stroke="#EEEEEE" stroke-width="1.6" fill="none"/><ellipse cx="42" cy="42" rx="18" ry="6" stroke="#B99A63" stroke-width="1.3" fill="none" transform="rotate(-24 42 42)"/>',
    },
    {
        "slug": "veritas",
        "num": "09",
        "title": "VERITAS AI",
        "tag": "FACT CHECK ENGINE",
        "stack": "AI · SEARCH · PYTHON",
        "status": "PUBLIC",
        "accent": "#A855F7",
        "delay": "1.12s",
        "icon": '<circle cx="42" cy="42" r="14" fill="#A855F7" fill-opacity="0.16" stroke="#C084FC" stroke-width="1.7"/><path d="M35 42 L40 47 L50 36" stroke="#EEEEEE" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    },
    {
        "slug": "sportshield",
        "num": "10",
        "title": "SPORTSHIELD",
        "tag": "AI SPORTS GUARD",
        "stack": "TYPESCRIPT · AI",
        "status": "LIVE",
        "accent": "#F97316",
        "delay": "1.26s",
        "icon": '<polygon points="42,24 56,33 52,55 42,60 32,55 28,33" fill="#F97316" fill-opacity="0.18" stroke="#FB923C" stroke-width="1.7"/><circle cx="42" cy="41" r="5" stroke="#EEEEEE" stroke-width="1.6" fill="none"/>',
    },
    {
        "slug": "ai-seema",
        "num": "11",
        "title": "AI SEEMA",
        "tag": "AI ASSISTANT",
        "stack": "JAVASCRIPT · VERCEL",
        "status": "LIVE",
        "accent": "#06B6D4",
        "delay": "1.40s",
        "icon": '<circle cx="42" cy="42" r="13" stroke="#22D3EE" stroke-width="1.6" fill="none"/><circle cx="42" cy="42" r="5" fill="#EEEEEE"/><line x1="42" y1="23" x2="42" y2="29" stroke="#22D3EE" stroke-width="1.6"/><line x1="42" y1="55" x2="42" y2="61" stroke="#22D3EE" stroke-width="1.6"/>',
    },
    {
        "slug": "ab-reality",
        "num": "12",
        "title": "AB REALITY",
        "tag": "DIGITAL SPACE",
        "stack": "TYPESCRIPT · VERCEL",
        "status": "LIVE",
        "accent": "#B99A63",
        "delay": "1.54s",
        "icon": '<polygon points="29,52 42,27 55,52" stroke="#B99A63" stroke-width="1.8" fill="none"/><rect x="37" y="42" width="10" height="10" fill="#EEEEEE" fill-opacity="0.85"/>',
    },
]


def render_card(r: dict) -> str:
    title = html.escape(r["title"])
    tag = html.escape(r["tag"])
    stack = html.escape(r["stack"])
    accent = r["accent"]
    delay = r["delay"]

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 156" width="280" height="156" fill="none">
  <defs>
    <linearGradient id="rb-{r['slug']}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="100%" stop-color="#070708" />
    </linearGradient>
    <clipPath id="clip-{r['slug']}">
      <polygon points="14,2 266,2 278,14 278,142 266,154 14,154 2,142 2,14" />
    </clipPath>
    <style>
      @keyframes freefall-{r['slug']} {{
        0%   {{ transform: translateY(-120px) rotate(-14deg); opacity: 0; }}
        18%  {{ opacity: 1; }}
        48%  {{ transform: translateY(4px) rotate(3deg); opacity: 1; }}
        64%  {{ transform: translateY(-16px) rotate(-2deg); }}
        78%  {{ transform: translateY(2px) rotate(1deg); }}
        88%  {{ transform: translateY(-5px) rotate(0deg); }}
        100% {{ transform: translateY(0px) rotate(0deg); opacity: 1; }}
      }}
      @keyframes impact-{r['slug']} {{
        0%, 44% {{ transform: scale(0.4); opacity: 0; }}
        52% {{ transform: scale(1.0); opacity: 0.75; }}
        75%, 100% {{ transform: scale(1.7); opacity: 0; }}
      }}
      .drop-logo {{
        transform-box: fill-box;
        transform-origin: center;
        animation: freefall-{r['slug']} 1.8s cubic-bezier(0.22, 1, 0.36, 1) {delay} both;
      }}
      .impact-ring {{
        transform-origin: 42px 42px;
        animation: impact-{r['slug']} 1.8s ease-out {delay} both;
      }}
      .r-num {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, monospace; font-size: 9.5px; letter-spacing: 0.22em; fill: #B99A63; }}
      .r-title {{ font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif; font-size: 18px; font-weight: 800; letter-spacing: 0.06em; fill: #EEEEEE; }}
      .r-tag {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, monospace; font-size: 9.5px; letter-spacing: 0.16em; fill: {accent}; }}
      .r-stack {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, monospace; font-size: 9px; letter-spacing: 0.14em; fill: #77797D; }}
    </style>
  </defs>

  <g clip-path="url(#clip-{r['slug']})">
    <polygon points="14,2 266,2 278,14 278,142 266,154 14,154 2,142 2,14" fill="url(#rb-{r['slug']})" stroke="#262629" stroke-width="1.2" />
    <line x1="18" y1="2.5" x2="140" y2="2.5" stroke="{accent}" stroke-width="2" />

    <!-- Recessed Socket + Impact Shockwave -->
    <rect x="16" y="16" width="52" height="52" rx="8" fill="#040405" stroke="#222225" />
    <circle cx="42" cy="42" r="18" stroke="{accent}" stroke-width="1.2" class="impact-ring" />

    <!-- Free-Fall Gravity Dropping Logo -->
    <g class="drop-logo">
      {r['icon']}
    </g>

    <!-- Status Pill -->
    <text x="260" y="30" class="r-num" text-anchor="end">{r['num']} · {r['status']}</text>

    <!-- Short Punchy Typography -->
    <text x="18" y="96" class="r-title">{title}</text>
    <text x="18" y="114" class="r-tag">{tag}</text>
    <line x1="18" y1="126" x2="262" y2="126" stroke="#1C1C1F" />
    <text x="18" y="142" class="r-stack">{stack}</text>
    <text x="262" y="142" fill="#B99A63" font-family="monospace" font-size="10" text-anchor="end">↗</text>
  </g>
</svg>
"""


def main():
    os.makedirs("assets/repos", exist_ok=True)
    for r in REPOS:
        with open(f"assets/repos/{r['slug']}.svg", "w", encoding="utf-8") as f:
            f.write(render_card(r))
    print(f"Generated {len(REPOS)} gravity-drop repo SVGs in assets/repos/")


if __name__ == "__main__":
    main()
