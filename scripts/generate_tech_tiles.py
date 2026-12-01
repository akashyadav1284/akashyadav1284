import html
import os

TILES = [
    {
        "slug": "cpp",
        "name": "C++ / C",
        "role": "DSA · CORE LOGIC",
        "color": "#00599C",
        "accent": "#659AD2",
        "detail": "Systems & Algorithms",
        "icon": '<polygon points="43,27 58,36 58,54 43,63 28,54 28,36" fill="#00599C" stroke="#659AD2" stroke-width="1.3"/><text x="43" y="50" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="800" text-anchor="middle">C++</text>',
    },
    {
        "slug": "python",
        "name": "PYTHON",
        "role": "AI · ML · BACKEND",
        "color": "#3776AB",
        "accent": "#FFD43B",
        "detail": "FastAPI & ML Pipelines",
        "icon": '<rect x="31" y="30" width="14" height="14" rx="4" fill="#3776AB"/><rect x="41" y="44" width="14" height="14" rx="4" fill="#FFD43B"/><circle cx="36" cy="35" r="1.8" fill="#FFFFFF"/><circle cx="50" cy="53" r="1.8" fill="#0A0A0B"/>',
    },
    {
        "slug": "typescript",
        "name": "TYPESCRIPT",
        "role": "STRICT FULL STACK",
        "color": "#3178C6",
        "accent": "#60A5FA",
        "detail": "Type-Safe Architecture",
        "icon": '<rect x="27" y="29" width="32" height="32" rx="4" fill="#3178C6"/><text x="45" y="54" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="800" text-anchor="middle">TS</text>',
    },
    {
        "slug": "javascript",
        "name": "JAVASCRIPT",
        "role": "ASYNC · WEB APIS",
        "color": "#F7DF1E",
        "accent": "#FDE047",
        "detail": "Realtime & DOM",
        "icon": '<rect x="27" y="29" width="32" height="32" rx="4" fill="#F7DF1E"/><text x="46" y="54" fill="#0A0A0B" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="800" text-anchor="middle">JS</text>',
    },
    {
        "slug": "nextjs",
        "name": "NEXT.JS",
        "role": "APP ROUTER · SSR",
        "color": "#FFFFFF",
        "accent": "#B99A63",
        "detail": "Full-Stack React",
        "icon": '<circle cx="43" cy="45" r="16" fill="#000000" stroke="#FFFFFF" stroke-width="1.8"/><path d="M 36 53 L 36 37 L 52 56" stroke="#FFFFFF" stroke-width="2.2" fill="none"/><line x1="50" y1="37" x2="50" y2="47" stroke="#FFFFFF" stroke-width="2.2"/>',
    },
    {
        "slug": "react",
        "name": "REACT",
        "role": "UI ARCHITECTURE",
        "color": "#61DAFB",
        "accent": "#61DAFB",
        "detail": "Component Systems",
        "icon": '<circle cx="43" cy="45" r="3.5" fill="#61DAFB"/><ellipse cx="43" cy="45" rx="16" ry="6.2" stroke="#61DAFB" stroke-width="1.4" fill="none"/><ellipse cx="43" cy="45" rx="16" ry="6.2" stroke="#61DAFB" stroke-width="1.4" fill="none" transform="rotate(60 43 45)"/><ellipse cx="43" cy="45" rx="16" ry="6.2" stroke="#61DAFB" stroke-width="1.4" fill="none" transform="rotate(-60 43 45)"/>',
    },
    {
        "slug": "threejs",
        "name": "THREE.JS",
        "role": "3D WEBGL · R3F",
        "color": "#EEEEEE",
        "accent": "#B99A63",
        "detail": "Interactive 3D",
        "icon": '<polygon points="43,29 58,57 28,57" stroke="#EEEEEE" stroke-width="1.6" fill="none"/><polygon points="43,38 51,53 35,53" stroke="#B99A63" stroke-width="1.4" fill="none"/><line x1="36" y1="43" x2="50" y2="43" stroke="#EEEEEE" stroke-width="1.2"/>',
    },
    {
        "slug": "tailwind",
        "name": "TAILWIND CSS",
        "role": "DESIGN SYSTEMS",
        "color": "#06B6D4",
        "accent": "#38BDF8",
        "detail": "Utility Styling",
        "icon": '<path d="M31 43c2-6 6-8 11-7 4 1 6 4 9 4 3 0 5-1 6-3-2 6-6 8-11 7-4-1-6-4-9-4-3 0-5 1-6 3zm-4 10c2-6 6-8 11-7 4 1 6 4 9 4 3 0 5-1 6-3-2 6-6 8-11 7-4-1-6-4-9-4-3 0-5 1-6 3z" fill="#06B6D4"/>',
    },
    {
        "slug": "nodejs",
        "name": "NODE · EXPRESS",
        "role": "REST · SOCKET.IO",
        "color": "#339933",
        "accent": "#68A063",
        "detail": "Backend Services",
        "icon": '<polygon points="43,28 57,36 57,54 43,62 29,54 29,36" fill="#339933" fill-opacity="0.22" stroke="#68A063" stroke-width="1.6"/><text x="43" y="49" fill="#68A063" font-family="monospace" font-size="11" font-weight="800" text-anchor="middle">JS</text>',
    },
    {
        "slug": "fastapi",
        "name": "FASTAPI",
        "role": "ASYNC ML APIS",
        "color": "#009688",
        "accent": "#2DD4BF",
        "detail": "Pydantic Inference",
        "icon": '<circle cx="43" cy="45" r="15" fill="#009688"/><polygon points="45,34 36,47 43,47 41,56 50,43 43,43" fill="#FFFFFF"/>',
    },
    {
        "slug": "mongodb",
        "name": "MONGODB",
        "role": "ATLAS · MONGOOSE",
        "color": "#47A248",
        "accent": "#4DB33D",
        "detail": "Document Storage",
        "icon": '<path d="M43 29 C50 38, 51 49, 43 59 C35 49, 36 38, 43 29 Z" fill="#47A248"/><line x1="43" y1="36" x2="43" y2="62" stroke="#A7F3D0" stroke-width="1.3"/>',
    },
    {
        "slug": "mysql",
        "name": "MYSQL",
        "role": "RELATIONAL DATA",
        "color": "#4479A1",
        "accent": "#F29111",
        "detail": "Structured SQL",
        "icon": '<rect x="28" y="31" width="30" height="28" rx="4" fill="#4479A1" fill-opacity="0.24" stroke="#4479A1" stroke-width="1.4"/><text x="43" y="49" fill="#F29111" font-family="monospace" font-size="11" font-weight="800" text-anchor="middle">SQL</text>',
    },
    {
        "slug": "pytorch",
        "name": "PYTORCH · TF",
        "role": "NEURAL NETWORKS",
        "color": "#EE4C2C",
        "accent": "#FF6F00",
        "detail": "Deep Learning",
        "icon": '<path d="M43 30 C49 35, 53 41, 52 48 C51 54, 47 58, 43 58 C38 58, 34 54, 34 48 C34 43, 37 39, 41 36" stroke="#EE4C2C" stroke-width="2.4" fill="none"/><circle cx="47" cy="35" r="2.5" fill="#FF6F00"/>',
    },
    {
        "slug": "sklearn",
        "name": "SCIKIT-LEARN",
        "role": "ISOLATION · DRIFT",
        "color": "#F7931E",
        "accent": "#3499CD",
        "detail": "Classical ML",
        "icon": '<ellipse cx="46" cy="45" rx="12" ry="9" fill="#F7931E" fill-opacity="0.88"/><circle cx="34" cy="49" r="6" fill="#3499CD" fill-opacity="0.9"/><text x="45" y="48" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8" font-weight="700" text-anchor="middle">learn</text>',
    },
    {
        "slug": "docker",
        "name": "DOCKER · CI/CD",
        "role": "VERCEL · FIREBASE",
        "color": "#2496ED",
        "accent": "#38BDF8",
        "detail": "Cloud & Containers",
        "icon": '<rect x="30" y="39" width="6" height="6" fill="#2496ED"/><rect x="38" y="39" width="6" height="6" fill="#2496ED"/><rect x="46" y="39" width="6" height="6" fill="#2496ED"/><rect x="38" y="32" width="6" height="6" fill="#2496ED"/><path d="M27 47 H58 C57 54, 51 58, 41 58 C32 58, 28 53, 27 47 Z" fill="#2496ED"/>',
    },
    {
        "slug": "iot",
        "name": "ESP32 · ARDUINO",
        "role": "EDGE TELEMETRY",
        "color": "#00979D",
        "accent": "#E7352C",
        "detail": "Embedded Sensors",
        "icon": '<circle cx="37" cy="45" r="7" stroke="#00979D" stroke-width="2.4" fill="none"/><circle cx="49" cy="45" r="7" stroke="#00979D" stroke-width="2.4" fill="none"/><line x1="34" y1="45" x2="40" y2="45" stroke="#EEEEEE" stroke-width="1.6"/><line x1="46" y1="45" x2="52" y2="45" stroke="#EEEEEE" stroke-width="1.6"/><line x1="49" y1="42" x2="49" y2="48" stroke="#EEEEEE" stroke-width="1.6"/>',
    },
]


def build_individual_svg(t: dict) -> str:
    safe_name = html.escape(t["name"])
    safe_role = html.escape(t["role"])
    safe_detail = html.escape(t["detail"])
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 120" width="280" height="120" fill="none">
  <defs>
    <linearGradient id="bg-{t['slug']}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="100%" stop-color="#070708" />
    </linearGradient>
    <linearGradient id="glass-{t['slug']}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EEEEEE" stop-opacity="0.16" />
      <stop offset="50%" stop-color="{t['color']}" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#080809" stop-opacity="0.92" />
    </linearGradient>
    <style>
      .card {{ transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); transform-origin: center; }}
      .back {{ opacity: 0; transition: opacity 0.35s ease; }}
      .front {{ opacity: 1; transition: opacity 0.35s ease; }}
      svg:hover .card {{ transform: scale(1.02); }}
      svg:hover .front {{ opacity: 0; }}
      svg:hover .back {{ opacity: 1; }}
      .title {{ font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif; font-size: 16.5px; font-weight: 800; letter-spacing: 0.06em; fill: #EEEEEE; }}
      .role {{ font-family: 'SF Mono', 'JetBrains Mono', Menlo, monospace; font-size: 9.5px; letter-spacing: 0.14em; fill: {t['accent']}; }}
      .detail {{ font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; font-size: 12.5px; font-weight: 500; fill: #EEEEEE; }}
    </style>
  </defs>

  <g class="card">
    <!-- Front Machined Tile -->
    <g class="front">
      <polygon points="14,2 266,2 278,14 278,106 266,118 14,118 2,106 2,14" fill="url(#bg-{t['slug']})" stroke="#28282B" stroke-width="1.2" />
      <line x1="18" y1="2.5" x2="128" y2="2.5" stroke="{t['color']}" stroke-width="2.2" />
      <rect x="16" y="21" width="54" height="54" rx="6" fill="#050506" stroke="{t['color']}" stroke-opacity="0.45" />
      <g transform="translate(0, 3)">
        {t['icon']}
      </g>
      <text x="84" y="48" class="title">{safe_name}</text>
      <text x="84" y="68" class="role">{safe_role}</text>
      <line x1="18" y1="90" x2="262" y2="90" stroke="#1C1C1E" />
      <text x="18" y="106" fill="#77797D" font-family="monospace" font-size="8.5" letter-spacing="1.8">OFFICIAL STACK // VERIFIED</text>
      <circle cx="258" cy="103" r="3" fill="{t['color']}" />
    </g>

    <!-- Glassmorphic Flip Back (works in direct SVG / hover-enabled viewers) -->
    <g class="back">
      <polygon points="14,2 266,2 278,14 278,106 266,118 14,118 2,106 2,14" fill="url(#glass-{t['slug']})" stroke="{t['accent']}" stroke-width="1.4" />
      <text x="22" y="34" class="role">{safe_name} // GLASS SPEC</text>
      <text x="22" y="62" class="detail">{safe_detail}</text>
      <text x="22" y="88" fill="#B9B9B9" font-family="monospace" font-size="9.5" letter-spacing="1.4">{safe_role}</text>
    </g>
  </g>
</svg>
"""


def main():
    os.makedirs("assets/tiles", exist_ok=True)
    for t in TILES:
        path = f"assets/tiles/{t['slug']}.svg"
        with open(path, "w", encoding="utf-8") as f:
            f.write(build_individual_svg(t))
    print(f"Generated {len(TILES)} official-color HD tile SVGs in assets/tiles/")


if __name__ == "__main__":
    main()
