export interface TechItem {
  name: string;
  logo: string;
  color: string;
  role: string;
  projects: string[];
}

export interface TechModule {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  items: TechItem[];
}

export interface EngineeringProject {
  id: string;
  code: string;
  title: string;
  category: string;
  year: string;
  description: string;
  contribution: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  status: "PUBLIC" | "PRIVATE ARCHITECTURE" | "LIVE DEPLOYMENT";
}

export interface AchievementItem {
  code: string;
  title: string;
  issuer: string;
  metric: string;
  date: string;
  detail: string;
}

export const TECH_MODULES: TechModule[] = [
  {
    id: "core",
    code: "MOD // 01",
    title: "CORE ENGINEERING",
    subtitle: "ALGORITHMIC FOUNDATION",
    summary:
      "Low-level memory reasoning, deterministic algorithm design, and structured problem solving in C and C++.",
    items: [
      {
        name: "C++",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
        color: "#00599C",
        role: "Systems programming, STL containers, and algorithmic problem solving",
        projects: ["DSA Practice", "Competitive Programming"],
      },
      {
        name: "C",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
        color: "#A8B9CC",
        role: "Procedural systems logic and embedded microcontroller fundamentals",
        projects: ["ESP32 Firmware", "Core Systems"],
      },
      {
        name: "Data Structures & Algorithms",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/thealgorithms/thealgorithms-original.svg",
        color: "#B99A63",
        role: "Trees, graphs, dynamic programming, and asymptotic complexity analysis",
        projects: ["LeetCode", "Code-A-Haunt Hackathon"],
      },
      {
        name: "Object-Oriented Design",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unifiedmodelinglanguage/unifiedmodelinglanguage-original.svg",
        color: "#E34F26",
        role: "Modular class hierarchies, interfaces, and decoupled service contracts",
        projects: ["FleetCargex", "AI-Anomaly"],
      },
    ],
  },
  {
    id: "fullstack",
    code: "MOD // 02",
    title: "FULL STACK ARCHITECTURE",
    subtitle: "WEB & API ENGINEERING",
    summary:
      "Type-safe web interfaces paired with event-driven backend APIs, WebSockets, and relational/document persistence.",
    items: [
      {
        name: "TypeScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        color: "#3178C6",
        role: "Strict schema validation and compile-time safety across client and API layers",
        projects: ["AI-Anomaly", "DarkTrace", "Portfolio"],
      },
      {
        name: "JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        color: "#F7DF1E",
        role: "Async runtime logic, WebSocket event loops, and interactive DOM engineering",
        projects: ["FleetCargex", "Wavechat", "Campus Super Hub"],
      },
      {
        name: "Next.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        color: "#EEEEEE",
        role: "App Router architectures, SSR/API routes, and high-craft digital interfaces",
        projects: ["FleetCargex", "DarkTrace", "Crest", "Portfolio"],
      },
      {
        name: "React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        color: "#61DAFB",
        role: "Component state orchestration and real-time analytics visualization",
        projects: ["AI-Anomaly", "Crest", "Wavechat"],
      },
      {
        name: "Node.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        color: "#339933",
        role: "Event-driven REST APIs, JWT auth, rate-limiting, and Socket.io streams",
        projects: ["FleetCargex", "DarkTrace", "Crest"],
      },
      {
        name: "Express.js",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
        color: "#B9B9B9",
        role: "Hardened middleware routing with Helmet, Zod validation, and CORS",
        projects: ["FleetCargex", "DarkTrace", "Crest"],
      },
      {
        name: "MongoDB",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
        color: "#47A248",
        role: "Multi-collection document schemas with Mongoose and Atlas indexing",
        projects: ["AI-Anomaly", "FleetCargex", "DarkTrace", "Portfolio"],
      },
      {
        name: "MySQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        color: "#4479A1",
        role: "Normalized relational schema design and structured SQL querying",
        projects: ["Campus Super Hub", "DBMS Practice"],
      },
      {
        name: "Tailwind CSS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        color: "#06B6D4",
        role: "Responsive utility architecture and bespoke metallic design tokens",
        projects: ["Portfolio", "DarkTrace", "Crest", "FleetCargex"],
      },
    ],
  },
  {
    id: "ai",
    code: "MOD // 03",
    title: "ARTIFICIAL INTELLIGENCE",
    subtitle: "APPLIED ML & INTELLIGENCE",
    summary:
      "Production-ready ML pipelines for anomaly detection, forecasting, NLP summarization, and automated inference.",
    items: [
      {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        color: "#3776AB",
        role: "ML modeling, asynchronous FastAPI inference services, and scientific pipelines",
        projects: ["AI-Anomaly", "CrashSense AI", "DarkTrace", "Campus Super Hub"],
      },
      {
        name: "Scikit-learn",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
        color: "#F7931E",
        role: "Isolation Forest, Random Forest, XGBoost, and statistical drift baselines",
        projects: ["AI-Anomaly", "DarkTrace", "CrashSense AI"],
      },
      {
        name: "PyTorch",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
        color: "#EE4C2C",
        role: "Deep sequence and neural model experimentation for multi-sensor telemetry",
        projects: ["AI-Anomaly", "AI Research Lab"],
      },
      {
        name: "TensorFlow",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        color: "#FF6F00",
        role: "Neural network architecture training and anomaly threshold evaluation",
        projects: ["AI-Anomaly", "Deep Learning Experiments"],
      },
      {
        name: "FastAPI",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
        color: "#009688",
        role: "Typed Pydantic v2 inference endpoints and WebSocket prediction streams",
        projects: ["AI-Anomaly", "Campus Super Hub", "CrashSense AI"],
      },
    ],
  },
  {
    id: "cloud",
    code: "MOD // 04",
    title: "CLOUD & INFRASTRUCTURE",
    subtitle: "DEPLOYMENT & AUTOMATION",
    summary:
      "Reproducible container builds, automated GitHub Actions pipelines, and managed cloud database operations.",
    items: [
      {
        name: "Docker",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        color: "#2496ED",
        role: "Multi-stage containerization and Compose orchestration for full-stack ML apps",
        projects: ["AI-Anomaly", "CrashSense AI"],
      },
      {
        name: "Git & GitHub",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        color: "#EEEEEE",
        role: "CI/CD workflows, automated testing gates, and scheduled SVG pipelines",
        projects: ["CrashSense AI", "akashyadav1284 Profile"],
      },
      {
        name: "Vercel",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
        color: "#EEEEEE",
        role: "Edge Next.js and React frontend deployments with zero-downtime previews",
        projects: ["AI-Anomaly", "Wavechat", "Portfolio"],
      },
      {
        name: "Firebase",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
        color: "#FFCA28",
        role: "Cloud messaging, authentication triggers, and real-time operational hooks",
        projects: ["FleetCargex"],
      },
    ],
  },
  {
    id: "iot",
    code: "MOD // 05",
    title: "EDGE COMPUTING & IOT",
    subtitle: "HARDWARE TELEMETRY",
    summary:
      "Connecting microcontroller sensor arrays to real-time cloud ingestion and ML anomaly calibration.",
    items: [
      {
        name: "ESP32 Firmware",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/embeddedc/embeddedc-original.svg",
        color: "#E7352C",
        role: "Custom C/Arduino `.ino` firmware streaming live hardware telemetry payloads",
        projects: ["AI-Anomaly (ESP32 Firmware)"],
      },
      {
        name: "Arduino",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
        color: "#00979D",
        role: "Rapid hardware prototyping, analog/digital sensor acquisition, and calibration",
        projects: ["AI-Anomaly", "CREST Robotics & AI"],
      },
    ],
  },
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: "ai-anomaly",
    code: "CASE // 01",
    title: "AI-Based IoT Sensor Anomaly Detection",
    category: "EDGE IOT & APPLIED MACHINE LEARNING",
    year: "2026",
    description:
      "Research-oriented multi-sensor IoT telemetry platform combining causal ML anomaly detection, explainability, virtual sensor simulation, and real-time WebSocket analytics.",
    contribution:
      "Architected the monorepo across FastAPI backend, 6-model ML research engine, ESP32 firmware, React 18 + TypeScript dashboard, and Docker multi-stage deployment.",
    highlights: [
      "6 standardized ML models with causal preprocessing & threshold calibration",
      "Asynchronous FastAPI service backed by MongoDB across 6 collections",
      "ESP32 microcontroller firmware (`esp32_firmware.ino`) & virtual IoT simulator",
      "Verified with 34 backend tests, sliding-window rate limiting, and Docker Compose",
    ],
    stack: ["FastAPI", "React 18", "TypeScript", "Python ML", "MongoDB", "ESP32", "Docker"],
    githubUrl: "https://github.com/akashyadav1284/AI-Anomaly",
    liveUrl: "https://ai-anomaly.vercel.app",
    status: "LIVE DEPLOYMENT",
  },
  {
    id: "darktrace",
    code: "CASE // 02",
    title: "DarkTrace (Aegis.SOC)",
    category: "SECURITY OPERATIONS & THREAT FORECASTING",
    year: "2026",
    description:
      "Enterprise-inspired Security Operations Center monitoring live network traffic, detecting anomalous packets via Isolation Forest, and projecting 24-hour threat probabilities.",
    contribution:
      "Engineered the 3-service architecture uniting a Next.js SOC console, Node.js/Socket.io IDS stream processor, and Python Flask ML prediction microservice.",
    highlights: [
      "Isolation Forest anomaly detection + Random Forest 24h threat forecasting",
      "Live IDS `snort.log` file tailing streamed over WebSockets with GeoIP mapping",
      "Automated OS-level firewall response hooks (`netsh advfirewall`) for critical alerts",
      "Real-time threat console, port analytics, and MongoDB Atlas incident logs",
    ],
    stack: ["Next.js", "Node.js", "Express", "Socket.io", "Python Flask", "Scikit-learn", "MongoDB"],
    githubUrl: "https://github.com/akashyadav1284/DarkTrace",
    image: "/projects/darktrace.png",
    status: "PUBLIC",
  },
  {
    id: "fleetcargex",
    code: "CASE // 03",
    title: "FleetCargex",
    category: "MULTI-SURFACE LOGISTICS ARCHITECTURE",
    year: "2026",
    description:
      "Full-scale cargo and logistics ecosystem spanning dedicated User, Agency, Driver, and Admin web applications alongside mobile clients and a centralized API server.",
    contribution:
      "Designed and built the Node.js/Express/MongoDB backend server, Next.js landing & portal apps, Socket.io real-time dispatch tracking, and Razorpay/Firebase integrations.",
    highlights: [
      "Unified Express API server with Helmet, Zod validation, rate limiting, and JWT",
      "Real-time Socket.io tracking across User, Driver, Agency, and Admin portals",
      "Cloudinary media pipelines, Firebase Admin notifications, and Razorpay payments",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io", "Firebase"],
    status: "PRIVATE ARCHITECTURE",
  },
  {
    id: "crest",
    code: "CASE // 04",
    title: "CREST — Innovation Studio Club",
    category: "WEBGL & INTERACTIVE MISSION CONTROL",
    year: "2025",
    description:
      "Official interactive 3D web platform for the CREST Robotics & AI Club at Lovely Professional University, engineered for events, domains, and hackathon workflows.",
    contribution:
      "Built the interactive Three.js / WebGL scenes, GSAP motion transitions, and backend submission workflows as Technical Member of the CREST Club.",
    highlights: [
      "Custom Three.js WebGL interactive scene with GSAP choreography",
      "Event, domain, team showcase, and hackathon management modules",
      "Integrated Express/MongoDB backend for project submissions and admin control",
    ],
    stack: ["Next.js", "React", "Three.js", "GSAP", "Node.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/akashyadav1284/Crest",
    image: "/projects/crest.png",
    status: "PUBLIC",
  },
  {
    id: "campus-hub",
    code: "CASE // 05",
    title: "Campus Super Hub",
    category: "APPLIED AI & STUDENT PRODUCTIVITY",
    year: "2026",
    description:
      "University operations dashboard uniting an AI academic email summarizer, live mess menu interface, and database-backed student exchange utilities.",
    contribution:
      "Collaborated during the AI Fusion Hackathon (Advitiya'26, IIT Ropar) to prototype the FastAPI backend, MySQL schema, and email summarization interface.",
    highlights: [
      "FastAPI + MySQL persistence layer for email summaries and campus services",
      "Categorizes and condenses long academic notices into actionable digests",
      "Configured for single-click Render deployment (`render.yaml`) with health checks",
    ],
    stack: ["FastAPI", "Python", "MySQL", "JavaScript", "HTML5", "CSS3"],
    githubUrl: "https://github.com/akashyadav1284/campus-Super-Hub",
    image: "/projects/campus-hub.png",
    status: "PUBLIC",
  },
  {
    id: "crashsense",
    code: "CASE // 06",
    title: "CrashSense AI & Wavechat",
    category: "ML SIMULATION LAB & REAL-TIME WEB",
    year: "2026",
    description:
      "Statistical ML research workbench featuring walk-forward validation, KS/PSI drift testing, and Monte Carlo simulation—paired with Wavechat real-time messaging.",
    contribution:
      "Built the modular FastAPI + Next.js 15 research dashboard for CrashSense AI (48 integration tests) and deployed Wavechat on Vercel.",
    highlights: [
      "Zero-lookahead feature extraction, XGBoost & Random Forest walk-forward validation",
      "Statistical analytics: Wilson CI, KS/PSI drift testing, and Ljung-Box checks",
      "Wavechat real-time JavaScript communication platform live on Vercel",
    ],
    stack: ["Next.js 15", "FastAPI", "Python", "XGBoost", "MongoDB", "JavaScript"],
    githubUrl: "https://github.com/akashyadav1284/crashsense-ai",
    liveUrl: "https://wavechat-bay.vercel.app",
    image: "/projects/Wavechat.png",
    status: "LIVE DEPLOYMENT",
  },
];

export interface RepoGravityItem {
  slug: string;
  num: string;
  name: string;
  tag: string;
  stack: string;
  accent: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const ALL_REPOS_GRAVITY: RepoGravityItem[] = [
  { slug: "ai-anomaly", num: "01", name: "AI-Anomaly", tag: "IoT ML Telemetry", stack: "FastAPI · React · ESP32", accent: "#009688", repoUrl: "https://github.com/akashyadav1284/AI-Anomaly", liveUrl: "https://ai-anomaly.vercel.app" },
  { slug: "darktrace", num: "02", name: "DarkTrace", tag: "AI SOC Defense", stack: "Next.js · Flask · ML", accent: "#E11D48", repoUrl: "https://github.com/akashyadav1284/DarkTrace" },
  { slug: "fleetcargex", num: "03", name: "FleetCargex", tag: "Cargo Logistics", stack: "Next.js · Node · Socket", accent: "#B99A63" },
  { slug: "crest", num: "04", name: "Crest", tag: "3D WebGL Mission", stack: "Three.js · GSAP · Next", accent: "#F59E0B", repoUrl: "https://github.com/akashyadav1284/Crest" },
  { slug: "campus-super-hub", num: "05", name: "campus-Super-Hub", tag: "Campus AI Hub", stack: "FastAPI · MySQL · JS", accent: "#3B82F6", repoUrl: "https://github.com/akashyadav1284/campus-Super-Hub" },
  { slug: "crashsense-ai", num: "06", name: "crashsense-ai", tag: "ML Drift Lab", stack: "FastAPI · XGB · Next 15", accent: "#10B981", repoUrl: "https://github.com/akashyadav1284/crashsense-ai" },
  { slug: "wavechat", num: "07", name: "Wavechat", tag: "Realtime Chat", stack: "React · WebSocket", accent: "#38BDF8", repoUrl: "https://github.com/akashyadav1284/Wavechat", liveUrl: "https://wavechat-bay.vercel.app" },
  { slug: "portfolio", num: "08", name: "Portfolio", tag: "3D WebGL Portal", stack: "Next.js · R3F · Mongo", accent: "#EEEEEE", repoUrl: "https://github.com/akashyadav1284/Portfolio", liveUrl: "https://portfolio-akash-rho.vercel.app" },
  { slug: "veritas", num: "09", name: "Veritas-Fact-Checker", tag: "Fact Engine", stack: "AI · Search · Python", accent: "#A855F7", repoUrl: "https://github.com/akashyadav1284/Veritas-Fact-Checker" },
  { slug: "sportshield", num: "10", name: "Sportshield", tag: "AI Sports Guard", stack: "TypeScript · AI", accent: "#F97316", repoUrl: "https://github.com/akashyadav1284/Sportshield", liveUrl: "https://sportshield-ai-eta.vercel.app" },
  { slug: "ai-seema", num: "11", name: "AI-Seema", tag: "AI Assistant", stack: "JavaScript · Vercel", accent: "#06B6D4", repoUrl: "https://github.com/akashyadav1284/AI-Seema", liveUrl: "https://ai-seema.vercel.app" },
  { slug: "ab-reality", num: "12", name: "AB-reality", tag: "Digital Space", stack: "TypeScript · Vercel", accent: "#B99A63", repoUrl: "https://github.com/akashyadav1284/AB-reality", liveUrl: "https://abreality.vercel.app" },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    code: "ACH // 01",
    title: "Naukri Campus Young Turks 2025",
    issuer: "Naukri Campus — India's Largest Skill Contest",
    metric: "99.96 Percentile",
    date: "SEP 2025",
    detail: "Ranked in the top 0.04% nationwide across analytical and technical engineering assessments.",
  },
  {
    code: "ACH // 02",
    title: "JEE Main & JEE Advanced 2025",
    issuer: "National Testing Agency / IIT Kanpur",
    metric: "97.6%ile · AIR 26,358",
    date: "APR – MAY 2025",
    detail: "Secured 97.6 percentile in JEE Main (AIR 45,712) and qualified JEE Advanced 2025 (83/360).",
  },
  {
    code: "ACH // 03",
    title: "CREST Club — Technical Member",
    issuer: "Lovely Professional University (Robotics & AI)",
    metric: "WebGL Lead",
    date: "DEC 2025",
    detail: "Designed and engineered the complete 3D interactive web platform for the CREST Innovation Studio.",
  },
  {
    code: "ACH // 04",
    title: "Hackathons & Competitive Prototyping",
    issuer: "IIT Ropar (Advitiya'26) & Coding Blocks LPU",
    metric: "#7 Code-A-Haunt",
    date: "OCT 2025 – FEB 2026",
    detail: "7th place in Code-A-Haunt interuniversity hackathon; rapid 3-hour build at AI Fusion Hackathon, IIT Ropar.",
  },
  {
    code: "ACH // 05",
    title: "AI & Systems Certifications",
    issuer: "Saylor Academy · Infosys Springboard · OpenxAI",
    metric: "Verified Credentials",
    date: "AUG 2025 – MAR 2026",
    detail: "CS205 Building with Artificial Intelligence, Introduction to AI, and Hands-on AI Bootcamp.",
  },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/akashyadav1284",
  linkedin: "https://www.linkedin.com/in/akasxhyadav/",
  email: "akashyadav9992462520@gmail.com",
  instagram: "https://www.instagram.com/akasxh_yadav/",
  portfolio: "https://portfolio-akash-rho.vercel.app",
};
