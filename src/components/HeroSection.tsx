import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Copy, Pause, Play, ArrowUpRight, Sparkles } from "lucide-react";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";
import { BlurText } from "./ui/BlurText";
import { SpotlightTile } from "./ui/SpotlightTile";
import { useAnthemAudio } from "../contexts/AudioContext";
import { useTheme } from "../contexts/ThemeContext";
import { Magnetic, usePointerSpotlight } from "./MotionKit";

interface HeroSectionProps {
  onScrollTo: (id: string) => void;
  onCopyEmail: () => void;
  onOpenDemo: (url: string, title: string) => void;
}

type TerminalTab = "systems" | "shift" | "specs";

export function HeroSection({
  onScrollTo,
  onCopyEmail,
  onOpenDemo,
}: HeroSectionProps) {
  const { isPlaying, togglePlay } = useAnthemAudio();
  const { reducedMotion } = useTheme();
  const [activeTab, setActiveTab] = useState<TerminalTab>("systems");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -72]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const { background: spotlightBg, onPointerMove } = usePointerSpotlight(15);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={onPointerMove}
      className="relative z-10 pt-32 pb-20 sm:pt-40 sm:pb-28 px-4 sm:px-6"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <motion.div
        style={{
          y: reducedMotion ? 0 : contentY,
          opacity: reducedMotion ? 1 : contentOpacity,
          scale: reducedMotion ? 1 : contentScale,
          transformOrigin: "top center",
        }}
        className="relative z-10 mx-auto max-w-[1140px]"
      >
        {/* Monumental Editorial Centerpiece */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[880px] mx-auto"
        >
          <div className="eyebrow-star mx-auto">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>AI ARCHITECT · FOUNDER · CHUDASAMA HEIR</span>
          </div>

          <h1 className="mt-6 font-serif-display text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight leading-[1.04] text-[var(--ink)]">
            <BlurText text="The code is the source." />
            <br />
            <em className="glint font-semibold">
              <BlurText text="The voice is the bridge." delay={0.28} />
            </em>
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--ink-2)] max-w-[720px] mx-auto">
            Krushnarajsinh Chudasama — Co-Founder &amp; Chief Developer of{" "}
            <a
              href="https://krushuchudasama03.github.io/Younglancers/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--brand-ink)] font-medium underline underline-offset-4 hover:text-[var(--brand)] transition-colors"
            >
              Younglancers
            </a>
            , AI Architect, builder of FocusForge, CivilAssist AI, and Sentinel
            Shield AI. Conferred the WSRO Judges&apos; Choice Award, competitive
            debater, and proud heir to the historic Raa Chudasama legacy of
            Sorath.
          </p>

          {/* Hero Actions */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Magnetic strength={9}>
              <LiquidButton
                size="xl"
                onClick={() => onScrollTo("conveyor-section")}
                className="rounded-full text-[var(--ink)] font-semibold"
                data-cursor="3D"
              >
                <span>Launch 3D Conveyor</span>
                <ArrowDown className="w-4 h-4" />
              </LiquidButton>
            </Magnetic>

            <Magnetic strength={7}>
              <MetalButton
                variant="gold"
                onClick={togglePlay}
                className="h-12 px-6 rounded-full"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause Anthem</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Listen to Anthem</span>
                  </>
                )}
              </MetalButton>
            </Magnetic>

            <Magnetic strength={7}>
              <MetalButton
                variant="default"
                onClick={onCopyEmail}
                title="Copy krushuchudasama03@gmail.com"
                className="h-12 px-6 rounded-full"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Email</span>
              </MetalButton>
            </Magnetic>
          </div>
        </motion.div>

        {/* Interactive 3D Tilt Architect Runtime Cockpit */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: "transform 0.18s ease-out",
          }}
          className="mt-14 mx-auto max-w-[1040px]"
        >
          <SpotlightTile borderBeam className="rounded-3xl">
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-4 bg-[var(--bg)]/35">
            <div className="flex items-center gap-3.5">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-2 font-mono-code text-[11px] font-semibold tracking-wider text-[var(--ink-2)]">
                <span className="status-dot" />
                <span>KRUSHNARAJ · ARCHITECT RUNTIME &amp; LIVE DEMOS</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "systems", label: "Systems Overview" },
                  { id: "shift", label: "Night Shift Activity" },
                  { id: "specs", label: "Engineering Specs" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    activeTab === t.id
                      ? "bg-[var(--brand-soft)] text-[var(--brand-ink)] border border-[var(--brand)]/35"
                      : "text-[var(--ink-3)] hover:text-[var(--ink)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 sm:p-8">
            {activeTab === "systems" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                    Active Shipped Systems
                  </div>
                  <div className="mt-2 font-serif-display text-2xl font-bold text-[var(--ink)]">
                    5 Platforms
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[var(--ink-2)]">
                    FocusForge, CivilAssist AI, Sentinel Shield, Younglancers, JARVIS
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                    Competitive Standing
                  </div>
                  <div className="mt-2 font-serif-display text-2xl font-bold text-[var(--brand-ink)]">
                    WSRO Winner
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[var(--ink-2)]">
                    Judges&apos; Choice Award · World STEM &amp; Robotics Olympiad
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                    Royal Dynasty Heritage
                  </div>
                  <div className="mt-2 font-serif-display text-2xl font-bold text-[var(--ink)]">
                    Kingdom of Sorath
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-[var(--ink-2)]">
                    Direct Chudasama Lineage (875–1472 CE · Ra Navghan)
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shift" && (
              <div className="font-mono-code text-xs sm:text-[13px] leading-8 text-[var(--ink-2)] space-y-1">
                <div>
                  <span className="text-[var(--brand-ink)] font-semibold">23:00</span>{" "}
                  [INIT] Midnight architecture compiler started. Zero telemetry leaks detected.
                </div>
                <div>
                  <span className="text-[var(--brand-ink)] font-semibold">01:30</span>{" "}
                  [AI ENGINE] FocusForge state sync verified on Vercel edge runtime.
                </div>
                <div>
                  <span className="text-[var(--brand-ink)] font-semibold">03:45</span>{" "}
                  [CIVILASSIST] Structural stress calculation nodes online at 99.98% accuracy.
                </div>
                <div>
                  <span className="text-[var(--brand-ink)] font-semibold">05:15</span>{" "}
                  [SENTINEL] Zero-knowledge client cryptography verified across test suites.
                </div>
                <div>
                  <span className="text-emerald-500 font-semibold">07:00</span>{" "}
                  [READY] All deliverables validated. Brief prepared for production.
                </div>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                    Primary Stack
                  </div>
                  <div className="mt-2 font-serif-display text-lg font-bold text-[var(--ink)]">
                    Next.js, Python, TypeScript
                  </div>
                  <div className="mt-1.5 text-xs text-[var(--ink-2)]">
                    FastAPI, WebCrypto, OpenGL, TailwindCSS
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                    Architecture Philosophy
                  </div>
                  <div className="mt-2 font-serif-display text-lg font-bold text-[var(--ink)]">
                    Client-Side First
                  </div>
                  <div className="mt-1.5 text-xs text-[var(--ink-2)]">
                    Deterministic compute, offline-first resiliency
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-3)]">
                    Global Deployment
                  </div>
                  <div className="mt-2 font-serif-display text-lg font-bold text-[var(--ink)]">
                    Vercel &amp; GitHub Edge
                  </div>
                  <div className="mt-1.5 text-xs text-[var(--ink-2)]">
                    Zero server dependencies, instantaneous cold starts
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Interactive Jump Bar */}
          <div className="border-t border-[var(--line)] bg-[var(--bg)]/30 px-6 py-4">
            <div className="font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--ink-3)] mb-2.5">
              Quick Launch Shipped Apps
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://focusforge-lake.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--brand)]/50 transition-colors"
              >
                <span>FocusForge</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--brand)]" />
              </a>
              <a
                href="https://civilassist-ai.vercel.app/#/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--brand)]/50 transition-colors"
              >
                <span>CivilAssist AI</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--brand)]" />
              </a>
              <a
                href="https://krushuchudasama03.github.io/Younglancers/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--brand)]/50 transition-colors"
              >
                <span>Younglancers</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--brand)]" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onOpenDemo(
                    "demos/sentinel-shield.html",
                    "Sentinel Shield AI — Cyber Defense Suite"
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-emerald-500/50 transition-colors cursor-pointer"
              >
                <span>Sentinel Shield</span>
                <span className="text-emerald-500 text-[10px]">▶</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenDemo(
                    "demos/jarvis-viewer.html",
                    "JARVIS v7/v8 — 3D Gesture & Voice Architecture"
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-emerald-500/50 transition-colors cursor-pointer"
              >
                <span>JARVIS v8</span>
                <span className="text-emerald-500 text-[10px]">▶</span>
              </button>
            </div>
          </div>
          </SpotlightTile>
        </motion.div>
      </motion.div>
    </section>
  );
}
