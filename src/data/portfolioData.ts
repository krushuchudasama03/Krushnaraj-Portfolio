export interface ProjectItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterCategories: Array<"ai" | "web" | "cyber" | "deck">;
  status: string;
  tier: string;
  ringColor: string;
  screenshot: string;
  url: string;
  isLocalDemo: boolean;
  demoTitle?: string;
  tech: string[];
  desc: string;
  colSpan: 5 | 6 | 7 | 12;
  ctaLabel: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "sentinel",
    title: "Sentinel Shield AI",
    categoryLabel: "Cyber Defense & Local NLP",
    filterCategories: ["ai", "cyber"],
    status: "FLAGSHIP CYBER-SAFETY",
    tier: "Zero-Knowledge Crypto",
    ringColor: "#10b981",
    screenshot: "assets/img/projects/sentinel-shield.png",
    url: "demos/sentinel-shield.html",
    isLocalDemo: true,
    demoTitle: "Sentinel Shield AI — Interactive Cyber Defense",
    tech: ["WebCrypto API", "Heuristic Scanner", "Local NLP", "Zero Telemetry", "HTML5 / JS"],
    desc: "An advanced client-side cyber-defense workspace. Features real-time heuristic phishing detection, zero-knowledge local password entropy calculation, and an offline-first conversational security advisor powered by lightweight in-browser NLP.",
    colSpan: 7,
    ctaLabel: "Launch Live Workspace",
  },
  {
    id: "focusforge",
    title: "FocusForge",
    categoryLabel: "Productivity & Deep Work",
    filterCategories: ["web", "ai"],
    status: "LIVE ON VERCEL",
    tier: "Flow State Engine",
    ringColor: "#d9b77e",
    screenshot: "assets/img/projects/focusforge.png",
    url: "https://focusforge-lake.vercel.app/",
    isLocalDemo: false,
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Vercel Edge", "Binaural Audio"],
    desc: "A high-performance deep-work command center engineered for sustained focus, task prioritization, binaural focus audio routing, and distraction mitigation.",
    colSpan: 5,
    ctaLabel: "Launch FocusForge",
  },
  {
    id: "civilassist",
    title: "CivilAssist AI",
    categoryLabel: "Infrastructure & Engineering",
    filterCategories: ["ai", "web"],
    status: "LIVE ENTERPRISE PLATFORM",
    tier: "Civil Engineering AI",
    ringColor: "#4167b8",
    screenshot: "assets/img/projects/civilassist.png",
    url: "https://civilassist-ai.vercel.app/#/dashboard",
    isLocalDemo: false,
    tech: ["AI Workflows", "FastAPI", "Structural ML", "Vercel Deployment"],
    desc: "Enterprise-grade intelligence dashboard for civil engineers and infrastructure architects. Streamlines compliance verification, structural load formulas, and real-time site analytics.",
    colSpan: 6,
    ctaLabel: "Open Command Dashboard",
  },
  {
    id: "jarvis",
    title: "JARVIS v7 / v8 AI Engine",
    categoryLabel: "3D Vision & Voice Synthesis",
    filterCategories: ["ai", "cyber", "deck"],
    status: "OPENGL 3D ARCHITECTURE",
    tier: "Gesture & Voice",
    ringColor: "#38bdf8",
    screenshot: "assets/img/projects/jarvis-viewer.png",
    url: "demos/jarvis-viewer.html",
    isLocalDemo: true,
    demoTitle: "JARVIS v7/v8 Architecture & Source Code Viewer",
    tech: ["Python 3", "PyOpenGL", "MediaPipe", "Voice Synthesis"],
    desc: "Futuristic autonomous intelligence system featuring 3D OpenGL particle holographic visuals, low-latency computer vision gesture control, and offline voice command synthesis.",
    colSpan: 6,
    ctaLabel: "Inspect Code & Architecture",
  },
  {
    id: "younglancers",
    title: "Younglancers Platform",
    categoryLabel: "Global Youth Creator Collective",
    filterCategories: ["web"],
    status: "CO-FOUNDER & TECH LEAD",
    tier: "Production Youth Platform",
    ringColor: "#bba5ee",
    screenshot: "assets/img/projects/younglancers.png",
    url: "https://krushuchudasama03.github.io/Younglancers/",
    isLocalDemo: false,
    tech: ["Client Architecture", "GitHub Pages", "Brand Strategy", "Production Code"],
    desc: "Curated collective of high-aptitude young developers, designers, and creators who deliver production-ready digital products with zero bureaucracy.",
    colSpan: 6,
    ctaLabel: "Visit Younglancers",
  },
  {
    id: "cybershield-deck",
    title: "Cyber Shield Executive Architecture Deck",
    categoryLabel: "Executive Threat Modeling",
    filterCategories: ["deck", "cyber"],
    status: "10-SLIDE INTERACTIVE PRESENTATION",
    tier: "Zero-Trust Architecture",
    ringColor: "#8fd6c1",
    screenshot: "assets/img/projects/cyber-shield-deck.png",
    url: "demos/cyber-shield-deck.html",
    isLocalDemo: true,
    demoTitle: "Cyber Shield Architecture Deck — 10 Interactive Slides",
    tech: ["Threat Modeling", "Zero-Trust", "WebCrypto", "Interactive Deck"],
    desc: "A full-screen interactive slide deck showcasing the threat modeling, cryptography vectors, and zero-trust engineering principles behind Krushnaraj's security systems.",
    colSpan: 12,
    ctaLabel: "Launch Executive Deck",
  },
];

export const PROJECT_HERO_IMAGES = [
  { src: "assets/img/projects/focusforge.png", alt: "FocusForge Deep-Work Command Center" },
  { src: "assets/img/projects/sentinel-shield.png", alt: "Sentinel Shield AI Cyber Defense" },
  { src: "assets/img/projects/civilassist.png", alt: "CivilAssist AI Engineering Dashboard" },
  { src: "assets/img/projects/jarvis-viewer.png", alt: "JARVIS v7/v8 3D OpenGL Architecture" },
  { src: "assets/img/projects/younglancers.png", alt: "Younglancers Youth Collective" },
  { src: "assets/img/projects/cyber-shield-deck.png", alt: "Cyber Shield Executive Deck" },
];

export const PERSONAL_HERO_IMAGES = [
  { src: "assets/img/krushnaraj-car.jpg", alt: "Forward Momentum · Driven by Ambition" },
  { src: "assets/img/krushnaraj-rock.jpg", alt: "Grounded in Clarity · Resolute & Composed" },
  { src: "assets/img/krushnaraj-ocean.jpg", alt: "Boundless Vision · Limitless Horizons" },
  { src: "assets/img/father-indravijaysinh.jpg", alt: "Indravijaysinh Chudasama · Pillar of Service" },
  { src: "assets/img/raa-chudasama-emblem.jpg", alt: "Royal Seal of Raa Chudasama Dynasty" },
];

export interface SyntraStage {
  id: number;
  tabLabel: string;
  badge: string;
  title: string;
  desc: string;
  telemetry: number;
  metricLabel: string;
}

export const SYNTRA_STAGES: SyntraStage[] = [
  {
    id: 0,
    tabLabel: "01 · Perception & Ingest",
    badge: "STAGE 01 // INGESTION",
    title: "Multi-Modal Inputs",
    desc: "Real-time computer vision gesture streams (MediaPipe), vocal synthesis tokens, and zero-latency browser audio decoding.",
    telemetry: 94,
    metricLabel: "94% Stream Throughput",
  },
  {
    id: 1,
    tabLabel: "02 · Heuristic AI Core",
    badge: "STAGE 02 // NEURAL CORE",
    title: "Heuristic AI Engine",
    desc: "Deterministic ML inference pipelines (FastAPI, PyTorch) combined with PyOpenGL 3D particle kinematics at 60 FPS.",
    telemetry: 98,
    metricLabel: "98% Inference Precision",
  },
  {
    id: 2,
    tabLabel: "03 · Zero-Knowledge Crypto",
    badge: "STAGE 03 // CRYPTO VAULT",
    title: "Zero-Knowledge Defense",
    desc: "Client-side WebCrypto API PBKDF2 entropy calculation, local NLP phishing scanners, and absolute zero telemetry leaks.",
    telemetry: 100,
    metricLabel: "100% Local Sovereignty",
  },
  {
    id: 3,
    tabLabel: "04 · Global Edge Mesh",
    badge: "STAGE 04 // SERVERLESS EDGE",
    title: "Global Resilient Mesh",
    desc: "Vercel Edge & GitHub CDN deployments with sub-50ms worldwide latency, immutable assets, and instant cold-starts.",
    telemetry: 96,
    metricLabel: "96% Edge Availability",
  },
  {
    id: 4,
    tabLabel: "05 · Shipped Platforms",
    badge: "STAGE 05 // REAL PRODUCTS",
    title: "Production Deliverables",
    desc: "FocusForge, CivilAssist AI, Sentinel Shield, and the Younglancers platform deployed in real commercial environments.",
    telemetry: 100,
    metricLabel: "100% Production Verified",
  },
];

export const PORTRAIT_MOMENTS = [
  {
    src: "assets/img/krushnaraj-car.jpg",
    alt: "Krushnarajsinh Chudasama — Forward Momentum",
    badge: "DRIVEN BY AMBITION",
    title: "Forward Momentum",
    desc: "Hunger for continuous progression and relentless execution.",
  },
  {
    src: "assets/img/krushnaraj-rock.jpg",
    alt: "Krushnarajsinh Chudasama — Grounded in Clarity",
    badge: "GROUNDED & RESOLUTE",
    title: "Grounded in Clarity",
    desc: "Composure under high stakes, rooted in timeless ancestral values.",
  },
  {
    src: "assets/img/krushnaraj-ocean.jpg",
    alt: "Krushnarajsinh Chudasama — Boundless Horizon",
    badge: "LIMITLESS HORIZON",
    title: "Boundless Vision",
    desc: "Looking far past existing constraints to build enduring institutions.",
  },
];

export const HONORS = [
  {
    badge: "WSRO CONFERRED",
    title: "Judges' Choice Award",
    desc: "Awarded at the World STEM & Robotics Olympiad for groundbreaking technological originality and poise.",
    accent: "Award",
  },
  {
    badge: "CHAMPIONSHIP GOLD",
    title: "Sahodaya Inter-School Debate",
    desc: "First place overall debater across multi-region schools, prevailing through rigorous rebuttal rounds.",
    accent: "Trophy",
  },
  {
    badge: "DIPLOMATIC DISTINCTION",
    title: "Model United Nations (MUN)",
    desc: "Recognized as Outstanding Delegate for geopolitical crisis resolution, multilateral caucus persuasion, and policy draftsmanship.",
    accent: "Globe",
  },
  {
    badge: "ORATORY & COMPERING",
    title: "Public Speaking & Anchoring",
    desc: "Seasoned master of ceremonies commanding large auditoriums with gravitas, humor, and intellectual clarity.",
    accent: "Mic",
  },
];

export const PRINCIPLES = [
  {
    num: "01",
    title: "Real Work, Real Demos",
    desc: "I do not showcase conceptual mockups. Every platform highlighted here is deployed, clickable, and verifiable in public view.",
  },
  {
    num: "02",
    title: "Structure Before Style",
    desc: "Aesthetics without rigorous underlying architecture are hollow. Every project is anchored on mathematical algorithms, type safety, and clean separation of concerns.",
  },
  {
    num: "03",
    title: "Absolute Privacy by Default",
    desc: "From Sentinel Shield's zero-knowledge cryptography to client-side heuristics, your data remains strictly yours — zero tracking, zero unauthorized telemetry.",
  },
];

export const FAQS = [
  {
    num: "01",
    q: "What technologies and stacks do you specialize in?",
    a: "I specialize in full-stack AI engineering, Next.js/React, TypeScript, Python (FastAPI, PyTorch, MediaPipe), WebCrypto cryptographic algorithms, OpenGL 3D computer vision engines, and high-performance serverless cloud architecture deployed across Vercel and edge runtimes.",
  },
  {
    num: "02",
    q: "What is the mission of Younglancers?",
    a: "Younglancers is a curated collective of high-aptitude young developers, designers, and creators who deliver production-ready digital products. We work directly with startups, businesses, and research initiatives on real commercial deliverables with zero bureaucracy.",
  },
  {
    num: "03",
    q: "Can I run the Sentinel Shield and JARVIS demos locally?",
    a: "Yes! Sentinel Shield AI runs 100% in your browser with zero external server dependencies. You can run it right now from the interactive modal or open it directly in its own tab. The JARVIS system includes complete Python source code for both v7 and v8 engines viewable in the built-in code viewer.",
  },
  {
    num: "04",
    q: "What is the story behind the Raa Chudasama heritage?",
    a: "The Chudasama dynasty of Saurashtra ruled the ancient kingdom of Sorath (Junagadh and Vanthali) from 875 to 1472 CE with monarchs carrying the royal title 'Ra' (રા). The dynasty is famed for the construction and defense of the Uparkot fortress and steadfast adherence to honor. Krushnarajsinh preserves this historic family heritage with pride.",
  },
  {
    num: "05",
    q: "Are you open to high-impact projects or leadership roles?",
    a: "Yes, I am actively open to select engineering partnerships, founding engineer roles, AI architecture consulting, and high-stakes oratory / competitive speaking engagements. Reach out directly via email.",
  },
];
