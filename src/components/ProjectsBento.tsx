import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { PROJECTS, ProjectItem } from "../data/portfolioData";
import { SpotlightTile } from "./ui/SpotlightTile";

type FilterType = "all" | "ai" | "web" | "cyber" | "deck";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all", label: "All Systems (6)" },
  { id: "ai", label: "AI & Intelligence" },
  { id: "web", label: "Live Web Apps" },
  { id: "cyber", label: "Cyber Defense" },
  { id: "deck", label: "Interactive Demos" },
];

interface ProjectsBentoProps {
  onOpenDemo: (url: string, title: string) => void;
}

export function ProjectsBento({ onOpenDemo }: ProjectsBentoProps) {
  const [filter, setFilter] = useState<FilterType>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategories.includes(filter));

  const getSpanClass = (proj: ProjectItem) => {
    if (proj.colSpan === 12) return "lg:col-span-12";
    if (proj.colSpan === 7) return "lg:col-span-7";
    if (proj.colSpan === 5) return "lg:col-span-5";
    return "lg:col-span-6";
  };

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[760px]">
          <div className="eyebrow-star">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>ENGINEERED &amp; DEPLOYED</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            Shipped Products &amp; Platforms
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-2)]">
            Deterministic architecture, enterprise AI pipelines, and
            zero-compromise cyber defense.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--brand)] text-white shadow-md"
                    : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--brand)]/50 hover:text-[var(--ink)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((proj) => (
              <motion.article
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28 }}
                whileHover={{ y: -4 }}
                className={getSpanClass(proj)}
              >
                <SpotlightTile borderBeam className="h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between group">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/60 px-3 py-1 font-mono-code text-[10px] font-semibold tracking-wider text-[var(--ink-2)]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: proj.ringColor }}
                      />
                      {proj.status}
                    </span>
                    <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 font-mono-code text-[10px] font-semibold text-[var(--brand-ink)]">
                      {proj.tier}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif-display text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--brand-ink)] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                    {proj.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[var(--line)] bg-[var(--bg)]/50 px-2.5 py-1 font-mono-code text-[11px] text-[var(--ink-2)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                  {proj.isLocalDemo ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenDemo(proj.url, proj.demoTitle || proj.title)
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] text-[var(--bg)] px-4 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <span>{proj.ctaLabel}</span>
                        <Play className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] px-4 py-2.5 text-xs font-medium text-[var(--ink-2)] hover:border-[var(--brand)] hover:text-[var(--ink)] transition-colors"
                      >
                        <span>Direct Tab</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </>
                  ) : (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] text-[var(--bg)] px-4 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <span>{proj.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                </SpotlightTile>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
