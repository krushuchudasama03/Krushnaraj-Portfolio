import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  01 — Scroll-scrubbed manifesto                                     */
/* ------------------------------------------------------------------ */

const MANIFESTO =
  "Every system here started as an empty file and a difficult question. I build for the moment the interface disappears — leaving only clarity, speed and intent. No templates, no borrowed shortcuts. Just architecture that still holds weight long after the trend has moved on.";

const WORDS = MANIFESTO.split(" ");

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [12, 0]);
  const blur = useTransform(progress, range, [3, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  return (
    <motion.span
      style={{ opacity, y, filter }}
      className="mr-[0.24em] inline-block will-change-transform"
    >
      {word}
    </motion.span>
  );
}

export function ScrollStatement() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.35]);
  const ghostX = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const ghostOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0, 0.5, 0.9]);

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative z-10 overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Oversized drafting word drifting behind the paragraph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none"
      >
        <motion.div
          style={{ x: ghostX, opacity: reducedMotion ? 0.35 : ghostOpacity }}
          className="whitespace-nowrap font-serif-display text-[26vw] font-black uppercase leading-none tracking-[-0.03em] text-transparent"
        >
          <span
            style={{
              WebkitTextStroke:
                "1px color-mix(in srgb, var(--ink) 9%, transparent)",
            }}
          >
            ARCHITECTURE
          </span>
        </motion.div>
      </div>

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-[220px_1fr] md:gap-14">
        {/* Sticky editorial rail */}
        <div className="self-start md:sticky md:top-28">
          <div className="eyebrow-star">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
            <span>01 — MANIFESTO</span>
          </div>

          <motion.p
            style={{ opacity: eyebrowOpacity }}
            className="mt-5 font-serif-display text-2xl font-bold leading-tight text-[var(--ink)]"
          >
            Built in the dark.
            <br />
            <em className="glint font-semibold">Shipped into daylight.</em>
          </motion.p>

          <div className="mt-8 hidden h-28 w-px overflow-hidden bg-[var(--line-strong)] md:block">
            <motion.div
              style={{ scaleY: railScale }}
              className="h-full w-full origin-top bg-[var(--brand)]"
            />
          </div>

          <div className="mt-3 hidden font-mono-code text-[9px] uppercase tracking-[0.24em] text-[var(--ink-3)] md:block">
            SCROLL TO READ
          </div>
        </div>

        {/* Scroll-linked word illumination */}
        <div>
          <p
            className="font-serif-display text-[clamp(1.55rem,3.5vw,2.9rem)] font-semibold leading-[1.32] tracking-[-0.01em] text-[var(--ink)]"
            aria-label={MANIFESTO}
          >
            {WORDS.map((word, i) => {
              const start = (i / WORDS.length) * 0.78;
              const end = Math.min(1, start + 0.22);
              return (
                <Word
                  key={`${word}-${i}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] pt-5 font-mono-code text-[10px] uppercase tracking-[0.18em] text-[var(--ink-3)]">
            <span className="text-[var(--brand-ink)]">CLARITY OVER DECORATION</span>
            <span className="text-[var(--brand)]">✦</span>
            <span>STRUCTURE OVER SPECTACLE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  02 — Scroll-velocity marquee                                       */
/* ------------------------------------------------------------------ */

const MARQUEE_ITEMS = [
  "AI ARCHITECT",
  "FOUNDER",
  "FULL-STACK ENGINEER",
  "DESIGN ENGINEER",
  "CREATIVE DEVELOPER",
  "WSRO WINNER",
];

function MarqueeRow({
  baseVelocity,
  direction,
  outlined = false,
}: {
  baseVelocity: number;
  direction: 1 | -1;
  outlined?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const directionFactor = useRef(1);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    let moveBy = direction * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) directionFactor.current = -1;
    else if (factor > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  const itemClass = outlined ? "text-transparent" : "text-[var(--ink)]";
  const itemStyle = outlined
    ? { WebkitTextStroke: "1px color-mix(in srgb, var(--ink) 30%, transparent)" }
    : undefined;

  return (
    <div
      className="overflow-hidden whitespace-nowrap"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
      }}
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${copy}-${item}`}
                className={`flex items-center gap-6 pr-6 font-serif-display text-[clamp(1.05rem,2.4vw,1.9rem)] font-bold uppercase tracking-[0.04em] ${itemClass}`}
                style={itemStyle}
              >
                {item}
                <span
                  className="text-[var(--brand)]"
                  style={{ WebkitTextStroke: "0", color: "var(--brand)" }}
                >
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function ScrollVelocityMarquee() {
  return (
    <section
      aria-label="Disciplines"
      className="relative z-10 my-6 overflow-hidden border-y border-[var(--line)] bg-[var(--surface)]/45 py-5 backdrop-blur-sm sm:my-8 sm:py-7"
    >
      <MarqueeRow baseVelocity={2.6} direction={-1} />
      <div className="my-3 flex items-center gap-3 px-6 sm:my-4">
        <span className="h-px flex-1 bg-[var(--line)]" />
        <span className="font-mono-code text-[9px] uppercase tracking-[0.3em] text-[var(--ink-3)]">
          SCROLL VELOCITY MODULATED
        </span>
        <span className="h-px flex-1 bg-[var(--line)]" />
      </div>
      <MarqueeRow baseVelocity={2.1} direction={1} outlined />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  03 — Depth parallax wrapper                                        */
/* ------------------------------------------------------------------ */

export function Parallax({
  children,
  strength = 26,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  04 — Pinned horizontal process chapter                             */
/* ------------------------------------------------------------------ */

const PHASES = [
  {
    num: "01",
    label: "SIGNAL",
    title: "Read the room",
    body: "Before a single component exists, I map the actual problem — constraints, audience, failure modes, and the one outcome that matters. Ambiguity gets written down until it turns into a brief.",
    tags: ["DISCOVERY", "AUDIT", "BRIEF"],
  },
  {
    num: "02",
    label: "STRUCTURE",
    title: "Draw the skeleton",
    body: "Architecture first: data shapes, routes, state ownership, and the seams where the system can grow without cracking. Everything downstream inherits this decision.",
    tags: ["SYSTEM DESIGN", "SCHEMA", "TOKENS"],
  },
  {
    num: "03",
    label: "MOTION",
    title: "Make it breathe",
    body: "Interfaces are choreography. Timing, easing, and reveal order carry as much meaning as colour — motion earns attention, then gets out of the way of the task.",
    tags: ["CHOREOGRAPHY", "EASING", "DEPTH"],
  },
  {
    num: "04",
    label: "SHIP",
    title: "Land it clean",
    body: "Performance budgets, accessible semantics, graceful fallbacks, and a release that can be reasoned about at 3am. Shipping is a design constraint, not an afterthought.",
    tags: ["PERF BUDGET", "A11Y", "RELEASE"],
  },
];

export function ScrollPanChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const counter = useTransform(scrollYProgress, (v) =>
    String(Math.min(PHASES.length, Math.floor(v * PHASES.length) + 1)).padStart(
      2,
      "0"
    )
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className={`relative z-10 ${reducedMotion ? "" : "h-[300vh] sm:h-[340vh]"}`}
      aria-label="Process"
    >
      <div
        className={`${
          reducedMotion ? "relative" : "sticky top-0"
        } flex h-[100svh] min-h-[600px] flex-col justify-center overflow-hidden border-y border-[var(--line)] bg-[var(--surface)]/35`}
      >
        {/* Header */}
        <div className="mx-auto w-full max-w-[1200px] px-4 pb-7 sm:px-6 sm:pb-9">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <div className="eyebrow-star">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                <span>02 — HOW IT GETS BUILT</span>
              </div>
              <h2 className="mt-4 max-w-[560px] font-serif-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[var(--ink)] sm:text-5xl">
                From first signal
                <br />
                <em className="glint font-semibold">to shipped system.</em>
              </h2>
            </div>
            <div className="hidden items-baseline gap-2 font-serif-display font-bold leading-none text-[var(--ink)] sm:flex">
              <motion.span className="text-5xl tabular-nums">{counter}</motion.span>
              <span className="font-mono-code text-[10px] tracking-[0.2em] text-[var(--ink-3)]">
                / 04 PHASES
              </span>
            </div>
          </div>

          <div className="mt-6 h-px w-full overflow-hidden bg-[var(--line-strong)]">
            <motion.div
              style={{ scaleX: railScale }}
              className="h-full w-full origin-left bg-[var(--brand)]"
            />
          </div>
        </div>

        {/* Horizontal track */}
        <div className="relative w-full overflow-hidden">
          <motion.div
            ref={trackRef}
            style={reducedMotion ? undefined : { x }}
            className={`flex w-max gap-4 px-4 will-change-transform sm:gap-6 sm:px-[max(1.5rem,calc((100vw-1200px)/2))] ${
              reducedMotion ? "overflow-x-auto pb-2" : ""
            }`}
          >
            {PHASES.map((phase) => (
              <article
                key={phase.num}
                className="glass-tile group relative flex h-[54vh] max-h-[400px] min-h-[320px] w-[80vw] max-w-[400px] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:h-[60vh] sm:w-[400px] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-8 font-serif-display text-[9rem] font-black leading-none text-transparent transition-transform duration-700 group-hover:-translate-y-1"
                  style={{
                    WebkitTextStroke:
                      "1px color-mix(in srgb, var(--brand) 26%, transparent)",
                  }}
                >
                  {phase.num}
                </div>

                <div className="relative">
                  <div className="font-mono-code text-[9px] font-semibold uppercase tracking-[0.28em] text-[var(--brand-ink)]">
                    {phase.label}
                  </div>
                  <h3 className="mt-4 font-serif-display text-2xl font-bold leading-tight text-[var(--ink)] sm:text-3xl">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-[var(--ink-2)] sm:text-sm">
                    {phase.body}
                  </p>
                </div>

                <div className="relative flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                  {phase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line-strong)] px-2.5 py-1 font-mono-code text-[8.5px] uppercase tracking-[0.16em] text-[var(--ink-3)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        <div className="mx-auto mt-6 flex w-full max-w-[1200px] items-center gap-3 px-4 font-mono-code text-[9px] uppercase tracking-[0.24em] text-[var(--ink-3)] sm:px-6">
          <span className="text-[var(--brand)]">✦</span>
          <span>{reducedMotion ? "HORIZONTAL CHAPTER" : "KEEP SCROLLING — THE CHAPTER PANS"}</span>
          <span className="h-px flex-1 bg-[var(--line)]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  05 — Fixed section progress rail                                   */
/* ------------------------------------------------------------------ */

const CHAPTERS = [
  { id: "top", label: "ORIGIN" },
  { id: "manifesto", label: "MANIFESTO" },
  { id: "process", label: "PROCESS" },
  { id: "projects", label: "PROJECTS" },
  { id: "conveyor-section", label: "3D LAB" },
  { id: "heritage", label: "HERITAGE" },
  { id: "moments", label: "MOMENTS" },
  { id: "contact", label: "CONTACT" },
];

export function ScrollProgressRail() {
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.42;
      let current = 0;
      CHAPTERS.forEach((chapter, i) => {
        const el = document.getElementById(chapter.id);
        if (!el) return;
        if (el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-4 top-1/2 z-[55] hidden -translate-y-1/2 lg:block"
    >
      <div className="relative flex flex-col items-end gap-4 pr-[7px]">
        <span className="absolute right-[3px] top-0 h-full w-px bg-[var(--line-strong)]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: fill }}
          className="absolute right-[3px] top-0 h-full w-px origin-top bg-[var(--brand)]"
        />
        {CHAPTERS.map((chapter, i) => {
          const isActive = i === active;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => goTo(chapter.id)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Scroll to ${chapter.label}`}
              className="group flex cursor-pointer items-center gap-2.5"
            >
              <span
                className={`whitespace-nowrap font-mono-code text-[8.5px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-[var(--brand-ink)] opacity-100"
                    : "translate-x-1 text-[var(--ink-3)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {String(i + 1).padStart(2, "0")} · {chapter.label}
              </span>
              <span
                className={`relative z-10 block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-2 w-2 bg-[var(--brand)] ring-4 ring-[var(--brand)]/15"
                    : "h-1.5 w-1.5 bg-[var(--ink-3)] ring-4 ring-transparent group-hover:bg-[var(--brand)]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  06 — Pointer-tilt surface                                          */
/* ------------------------------------------------------------------ */

export function TiltSurface({
  children,
  className = "",
  max = 7,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * max * 2, ry: px * max * 2 });
    setActive(true);
  };

  const reset = () => {
    setTilt({ rx: 0, ry: 0 });
    setActive(false);
  };

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className={className}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: active
            ? "transform 120ms ease-out"
            : "transform 500ms cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
