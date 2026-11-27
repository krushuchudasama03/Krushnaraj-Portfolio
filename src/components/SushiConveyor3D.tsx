import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "../data/portfolioData";
import { useTheme } from "../contexts/ThemeContext";
import { MetalButton } from "@/components/ui/liquid-glass-button";

interface SushiConveyor3DProps {
  onOpenDemo: (url: string, title: string) => void;
  onToast: (msg: string) => void;
}

export function SushiConveyor3D({ onOpenDemo, onToast }: SushiConveyor3DProps) {
  const { reducedMotion } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLDivElement | null)[]>([]);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current) {
        if (!reducedMotion && !isPausedRef.current && !isHoveredRef.current) {
          angleRef.current += dt * 0.24;
        }
        // Apply inertia coasting
        if (Math.abs(velocityRef.current) > 0.0002) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.93;
        } else {
          velocityRef.current = 0;
        }
      }

      const container = containerRef.current;
      const w = container ? container.clientWidth : 900;
      const rx = Math.min(390, Math.max(150, w * 0.36));
      const ry = Math.min(115, Math.max(60, w * 0.11));

      const count = PROJECTS.length;
      for (let i = 0; i < count; i++) {
        const el = plateRefs.current[i];
        if (!el) continue;

        const theta = angleRef.current + (i / count) * Math.PI * 2;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = (Math.sin(theta) + 1) * 0.5; // 0 (back) .. 1 (front)

        const scale = 0.66 + depth * 0.42;
        const opacity = 0.42 + depth * 0.58;
        const zIndex = Math.round(depth * 100);
        const tiltY = -Math.cos(theta) * 14;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${tiltY.toFixed(1)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragMovedRef.current = false;
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 4) dragMovedRef.current = true;
    dragStartXRef.current = e.clientX;
    const deltaAngle = dx * 0.0045;
    angleRef.current += deltaAngle;
    velocityRef.current = deltaAngle * 0.85;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const stepConveyor = (dir: 1 | -1) => {
    velocityRef.current += dir * 0.085;
  };

  const handleCopyUrl = async (url: string) => {
    const fullUrl = url.startsWith("http")
      ? url
      : `${window.location.origin}/${url}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      onToast("Project URL copied to clipboard");
    } catch {
      onToast(fullUrl);
    }
  };

  return (
    <section
      id="conveyor-section"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <div className="text-center max-w-[820px] mx-auto">
          <div className="eyebrow-star mx-auto">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>KAITEN 3D CONVEYOR SHOWCASE · REAL SCREENSHOTS</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            The Project Conveyor Belt
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">
            A continuous stadium-shaped 3D conveyor loop of shipped systems. Hover
            over any platter to gently pause the belt, drag or swipe to scrub with
            inertia physics, and click any platter to inspect and launch its live
            project destination URL.
          </p>
        </div>

        {/* 3D Conveyor Stage */}
        <div
          ref={containerRef}
          onMouseEnter={() => (isHoveredRef.current = true)}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            isDraggingRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          data-cursor="DRAG"
          className="relative mt-12 h-[420px] sm:h-[470px] w-full flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing"
          style={{ perspective: "1400px" }}
          aria-label="3D Interactive Project Conveyor Belt"
        >
          {/* Elliptical Track Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[88%] max-w-[880px] h-[240px] sm:h-[270px] rounded-full border-2 border-[var(--brand)]/25 shadow-[0_0_70px_rgba(217,183,126,0.12)]"
            style={{
              transform: "rotateX(64deg)",
              background:
                "radial-gradient(ellipse at center, transparent 58%, var(--brand-soft) 100%)",
            }}
          />

          {/* Orbiting Project Platters */}
          <div className="relative w-full h-full flex items-center justify-center">
            {PROJECTS.map((proj, idx) => (
              <div
                key={proj.id}
                ref={(el) => {
                  plateRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (!dragMovedRef.current) {
                    setSelectedProject(proj);
                  }
                }}
                data-cursor="VIEW"
                className="absolute w-[230px] sm:w-[270px] rounded-3xl border border-[var(--line-strong)] bg-[var(--surface-strong)] backdrop-blur-xl p-3 shadow-2xl cursor-pointer transition-shadow hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.4)]"
                style={{
                  willChange: "transform, opacity",
                  borderTopColor: proj.ringColor,
                  borderTopWidth: "3px",
                }}
              >
                <div className="relative h-[126px] sm:h-[144px] w-full overflow-hidden rounded-2xl bg-[var(--bg-2)]">
                  <img
                    src={proj.screenshot}
                    alt={proj.title}
                    draggable={false}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span
                    className="absolute top-2 left-2 rounded-full px-2.5 py-0.5 font-mono-code text-[9px] font-bold tracking-wider text-white shadow"
                    style={{ backgroundColor: proj.ringColor }}
                  >
                    {proj.status}
                  </span>
                </div>

                <div className="mt-3 px-1">
                  <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-3)]">
                    {proj.categoryLabel}
                  </div>
                  <h3 className="mt-0.5 font-serif-display text-base font-bold text-[var(--ink)] truncate">
                    {proj.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {proj.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[var(--bg)]/70 border border-[var(--line)] px-1.5 py-0.5 font-mono-code text-[9px] text-[var(--ink-2)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => stepConveyor(-1)}
            aria-label="Rotate conveyor backwards"
            className="h-11 w-11 rounded-full border border-[var(--line)] bg-[var(--surface)] backdrop-blur-md flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume conveyor" : "Pause conveyor"}
            className="h-11 px-5 rounded-full border border-[var(--line)] bg-[var(--surface)] backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--brand)] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4 text-[var(--brand)]" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4 text-[var(--brand)]" />
                <span>Pause</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => stepConveyor(1)}
            aria-label="Rotate conveyor forwards"
            className="h-11 w-11 rounded-full border border-[var(--line)] bg-[var(--surface)] backdrop-blur-md flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Project Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] rounded-3xl border border-[var(--line-strong)] bg-[var(--surface-strong)] backdrop-blur-2xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-56 sm:h-64 w-full bg-[var(--bg-2)]">
                <img
                  src={selectedProject.screenshot}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close inspector"
                  className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 font-mono-code text-[10px] font-bold text-white"
                    style={{ backgroundColor: selectedProject.ringColor }}
                  >
                    {selectedProject.status}
                  </span>
                  <span className="rounded-full border border-[var(--line)] px-3 py-1 font-mono-code text-[10px] text-[var(--ink-2)]">
                    {selectedProject.tier}
                  </span>
                </div>

                <h3 className="mt-3 font-serif-display text-2xl font-bold text-[var(--ink)]">
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-2)]">
                  {selectedProject.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[var(--line)] bg-[var(--bg)]/60 px-2.5 py-1 font-mono-code text-[11px] text-[var(--ink-2)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedProject.isLocalDemo ? (
                    <MetalButton
                      variant="gold"
                      onClick={() => {
                        const proj = selectedProject;
                        setSelectedProject(null);
                        onOpenDemo(proj.url, proj.demoTitle || proj.title);
                      }}
                    >
                      <Play className="w-4 h-4" />
                      <span>Launch Interactive Demo</span>
                    </MetalButton>
                  ) : (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                    >
                      <span>Launch Project URL</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyUrl(selectedProject.url)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)]/60 px-4 py-2.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--brand)] transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy URL</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
