import React, { useRef } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Chapter header — numbered kicker + masked display lines            */
/* ------------------------------------------------------------------ */

type ChapterLine = string | { text: string; accent?: boolean };

export function ChapterHeader({
  index,
  kicker,
  lines,
  lead,
  align = "left",
  size = "lg",
  className = "",
}: {
  index: string;
  kicker: string;
  lines: ChapterLine[];
  lead?: React.ReactNode;
  align?: "left" | "center";
  size?: "md" | "lg";
  className?: string;
}) {
  const centered = align === "center";
  const titleSize =
    size === "lg"
      ? "text-[clamp(2.2rem,5.4vw,4.25rem)]"
      : "text-[clamp(1.85rem,3.9vw,3rem)]";

  return (
    <div className={`${centered ? "mx-auto text-center" : ""} ${className}`}>
      <div
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span className="font-mono-code text-[10px] font-semibold tracking-[0.22em] text-[var(--brand)]">
          {index}
        </span>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="h-px w-10 origin-left bg-[var(--brand)]/60"
        />
        <span className="font-mono-code text-[9px] font-semibold uppercase tracking-[0.26em] text-[var(--ink-2)] sm:text-[10px]">
          {kicker}
        </span>
      </div>

      <h2
        className={`mt-5 font-serif-display font-extrabold leading-[1.02] tracking-[-0.02em] text-[var(--ink)] ${titleSize}`}
      >
        {lines.map((line, i) => {
          const text = typeof line === "string" ? line : line.text;
          const accent = typeof line === "string" ? false : line.accent;
          return (
            <span
              key={`${text}-${i}`}
              className="block overflow-hidden pb-[0.09em] -mb-[0.09em]"
            >
              <motion.span
                initial={{ y: "112%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{
                  duration: 1,
                  delay: 0.06 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block will-change-transform"
              >
                {accent ? (
                  <em className="glint font-semibold">{text}</em>
                ) : (
                  text
                )}
              </motion.span>
            </span>
          );
        })}
      </h2>

      {lead ? (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-4 text-sm leading-relaxed text-[var(--ink-2)] sm:text-base ${
            centered ? "mx-auto max-w-[680px]" : "max-w-[720px]"
          }`}
        >
          {lead}
        </motion.div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Staggered entrances for card grids                                 */
/* ------------------------------------------------------------------ */

const containerVariants = (stagger: number, delay: number) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

const itemVariants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.07,
  delay = 0.05,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      variants={containerVariants(stagger, delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll-triggered image reveal                                      */
/* ------------------------------------------------------------------ */

export function ImageReveal({
  children,
  className = "",
  innerClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(14% 12% 14% 12%)", scale: 1.14 }}
        animate={
          inView
            ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
            : undefined
        }
        transition={{ duration: 1.25, ease: [0.76, 0, 0.24, 1] }}
        className={`h-full w-full ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Magnetic wrapper for primary controls                              */
/* ------------------------------------------------------------------ */

export function Magnetic({
  children,
  strength = 12,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px * strength * 2);
    my.set(py * strength * 2);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll-filled display wordmark                                     */
/* ------------------------------------------------------------------ */

export function ScrollWordmark({
  word,
  sub,
}: {
  word: string;
  sub: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [54, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const fillClip = useTransform(
    scrollYProgress,
    [0.2, 0.92],
    ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const subOpacity = useTransform(scrollYProgress, [0.55, 1], [0.15, 1]);
  const subY = useTransform(scrollYProgress, [0.55, 1], [16, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative select-none overflow-hidden pt-10 pb-8 sm:pt-14 sm:pb-10"
    >
      <motion.div
        style={{ y, scale, transformOrigin: "bottom center" }}
        className="will-change-transform"
      >
        <div className="relative mx-auto w-fit font-serif-display text-[clamp(2.9rem,12.5vw,10.5rem)] font-black uppercase leading-[0.82] tracking-[-0.035em]">
          <span
            className="block text-transparent"
            style={{
              WebkitTextStroke:
                "1px color-mix(in srgb, var(--ink) 26%, transparent)",
            }}
          >
            {word}
          </span>
          <motion.span
            style={{ clipPath: fillClip }}
            className="absolute inset-0 block text-[var(--ink)]"
          >
            {word}
          </motion.span>
        </div>

        <motion.div
          style={{ opacity: subOpacity, y: subY }}
          className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-center font-mono-code text-[9px] uppercase tracking-[0.34em] text-[var(--ink-3)] sm:text-[10px]"
        >
          <span>{sub}</span>
          <span className="text-[var(--brand)]">✦</span>
          <span className="text-[var(--brand-ink)]">SCROLL TO CLOSE</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Pointer spotlight for large surfaces                               */
/* ------------------------------------------------------------------ */

export function usePointerSpotlight(strength = 15) {
  const sx = useMotionValue(50);
  const sy = useMotionValue(28);
  const xPct = useTransform(sx, (v) => `${v}%`);
  const yPct = useTransform(sy, (v) => `${v}%`);
  const background = useMotionTemplate`radial-gradient(620px circle at ${xPct} ${yPct}, color-mix(in srgb, var(--brand) ${strength}%, transparent), transparent 62%)`;

  const onPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    sx.set(((e.clientX - rect.left) / rect.width) * 100);
    sy.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return { background, onPointerMove };
}
