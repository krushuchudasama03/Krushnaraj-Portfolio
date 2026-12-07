import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

const NAME = ["KRUSHNARAJ", "CHUDASAMA"];

function SplitLine({
  word,
  delayBase,
  accent,
  exiting,
}: {
  word: string;
  delayBase: number;
  accent?: boolean;
  exiting: boolean;
}) {
  return (
    <span className="flex justify-center overflow-hidden pb-[0.08em] -mb-[0.08em]">
      {word.split("").map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={{ y: "115%", rotate: 5, opacity: 0 }}
          animate={
            exiting
              ? { y: "-118%", rotate: -4, opacity: 0 }
              : { y: "0%", rotate: 0, opacity: 1 }
          }
          transition={
            exiting
              ? {
                  duration: 0.62,
                  delay: i * 0.018,
                  ease: [0.76, 0, 0.24, 1],
                }
              : {
                  duration: 1.05,
                  delay: delayBase + i * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }
          }
          className={`inline-block ${accent ? "text-[var(--brand)]" : ""}`}
          style={{ transformOrigin: "bottom left" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function IntroSequence({ onDone }: { onDone: () => void }) {
  const { reducedMotion } = useTheme();
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting">("loading");
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setPhase("exiting");
  }, []);

  // Lock page scrolling while the intro owns the viewport.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  // Count 000 → 100 over the intro timeline.
  useEffect(() => {
    if (reducedMotion) {
      finish();
      return;
    }

    let raf = 0;
    let hold = 0;
    const started = performance.now();
    const DURATION = 2300;

    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased * 100);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        hold = window.setTimeout(finish, 320);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hold);
    };
  }, [reducedMotion, finish]);

  // Hand control to the page once the wipe has played out.
  useEffect(() => {
    if (phase !== "exiting") return;
    const t = window.setTimeout(onDone, 1080);
    return () => window.clearTimeout(t);
  }, [phase, onDone]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish]);

  const status =
    progress < 24
      ? "INITIALIZING INTERFACE"
      : progress < 58
        ? "LOADING ARCHITECTURE"
        : progress < 92
          ? "CRAFTING MOTION"
          : "READY";

  const exiting = phase === "exiting";

  return (
    <>
      {/* Trailing champagne sheet that chases the wipe upward */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ y: exiting ? "-105%" : "105%" }}
        transition={{ duration: 1.02, delay: exiting ? 0.14 : 0, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-0 z-[99]"
        style={{
          background:
            "linear-gradient(to top, color-mix(in srgb, var(--brand) 22%, var(--bg)) 0%, var(--bg) 100%)",
        }}
      />

      <motion.div
        role="dialog"
        aria-label="Portfolio intro sequence"
        onClick={finish}
        initial={false}
        animate={{ clipPath: exiting ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-[var(--bg)] px-5 py-5 sm:px-9 sm:py-7"
      >
      {/* Ambient daylight wash + drafting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 90% at 50% -10%, color-mix(in srgb, var(--brand) 16%, transparent) 0%, transparent 58%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in srgb, var(--ink) 7%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--ink) 7%, transparent) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(120% 90% at 50% 40%, black 10%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 40%, black 10%, transparent 78%)",
        }}
      />

      {/* Slow scanning hairline */}
      <motion.div
        aria-hidden="true"
        initial={{ y: "-2vh", opacity: 0 }}
        animate={{ y: "102vh", opacity: [0, 0.55, 0.55, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand) 55%, transparent), transparent)",
        }}
      />

      <motion.div
        animate={exiting ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeIn" }}
        className="relative z-10"
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 font-mono-code text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--ink-2)] sm:text-[10px]">
          <div className="flex items-center gap-2.5">
            <span className="status-dot" />
            <span className="text-[var(--ink)]">KRUSHNARAJ · KC</span>
            <span className="hidden sm:inline text-[var(--ink-3)]">
              / AI ARCHITECT
            </span>
          </div>
          <div className="text-right leading-relaxed text-[var(--ink-3)]">
            <div>PORTFOLIO — 2026</div>
            <div className="hidden sm:block">SORATH · GUJARAT</div>
          </div>
        </div>
      </motion.div>

      {/* Monumental name reveal */}
      <motion.div
        animate={exiting ? { y: -22, scale: 1.015 } : { y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-5 flex items-center gap-3 sm:mb-7"
        >
          <span className="h-px w-8 bg-[var(--brand)]/50 sm:w-12" />
          <span className="font-mono-code text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--brand-ink)] sm:text-[10px]">
            EST. 2026 · THE ARCHITECT
          </span>
          <span className="h-px w-8 bg-[var(--brand)]/50 sm:w-12" />
        </motion.div>

        <h1 className="w-full text-center font-serif-display text-[clamp(2.35rem,11.2vw,9.5rem)] font-black leading-[0.92] tracking-[-0.02em] text-[var(--ink)]">
          <SplitLine word={NAME[0]} delayBase={0.25} exiting={exiting} />
          <SplitLine word={NAME[1]} delayBase={0.55} accent exiting={exiting} />
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-mono-code text-[9px] uppercase tracking-[0.18em] text-[var(--ink-2)] sm:mt-8 sm:text-[10px]"
        >
          <span>FOUNDER</span>
          <span className="text-[var(--brand)]">✦</span>
          <span>FULL-STACK ENGINEER</span>
          <span className="text-[var(--brand)]">✦</span>
          <span>CREATIVE DEVELOPER</span>
        </motion.div>
      </motion.div>

      {/* Progress readout */}
      <motion.div
        animate={exiting ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeIn" }}
        className="relative z-10"
      >
        <div className="flex items-end justify-between gap-6">
          <div className="font-mono-code text-[9px] uppercase tracking-[0.24em] text-[var(--ink-3)] sm:text-[10px]">
            <div className="text-[var(--ink)]">{status}</div>
            <div className="mt-1 hidden sm:block">
              SCROLL LOCKED · PRESS ESC TO SKIP
            </div>
          </div>
          <div className="flex items-baseline gap-1 font-serif-display text-[clamp(2.4rem,7vw,4.4rem)] font-bold leading-none tabular-nums text-[var(--ink)]">
            {String(Math.round(progress)).padStart(3, "0")}
            <span className="font-mono-code text-[10px] font-semibold text-[var(--brand-ink)]">
              %
            </span>
          </div>
        </div>

        <div className="mt-4 h-px w-full overflow-hidden bg-[var(--line-strong)]">
          <div
            className="h-full bg-[var(--brand)]"
            style={{ width: `${progress}%`, transition: "width 90ms linear" }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono-code text-[8.5px] uppercase tracking-[0.2em] text-[var(--ink-3)] sm:text-[9px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[var(--brand)]">✦</span>
            LOADING THE EXPERIENCE
          </span>
          <span className="inline-flex items-center gap-1">
            SKIP <ArrowDownRight className="h-3 w-3" />
          </span>
        </div>
      </motion.div>
      </motion.div>
    </>
  );
}
