import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { useTheme } from "../contexts/ThemeContext";
import { useAnthemAudio } from "../contexts/AudioContext";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  action: () => void;
}

export function CommandPaletteModal({
  open,
  onClose,
  onScrollTo,
  onOpenDemo,
  onCopyEmail,
}: {
  open: boolean;
  onClose: () => void;
  onScrollTo: (id: string) => void;
  onOpenDemo: (url: string, title: string) => void;
  onCopyEmail: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { toggleTheme } = useTheme();
  const { togglePlay } = useAnthemAudio();
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(
    () => [
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: p.title,
        group: p.categoryLabel,
        action: () => {
          if (p.isLocalDemo) {
            onOpenDemo(p.url, p.demoTitle || p.title);
          } else {
            window.open(p.url, "_blank", "noopener,noreferrer");
          }
        },
      })),
      {
        id: "nav-conveyor",
        label: "Jump to 3D Project Conveyor",
        group: "Section",
        action: () => onScrollTo("conveyor-section"),
      },
      {
        id: "nav-heritage",
        label: "Jump to Raa Chudasama Heritage",
        group: "Section",
        action: () => onScrollTo("heritage"),
      },
      {
        id: "act-anthem",
        label: "Play / Pause Royal Anthem",
        group: "Audio",
        action: togglePlay,
      },
      {
        id: "act-theme",
        label: "Toggle Daylight / Midnight Theme",
        group: "Appearance",
        action: toggleTheme,
      },
      {
        id: "act-email",
        label: "Copy krushuchudasama03@gmail.com",
        group: "Contact",
        action: onCopyEmail,
      },
    ],
    [onScrollTo, onOpenDemo, onCopyEmail, togglePlay, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].action();
      onClose();
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-md pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-[580px] rounded-3xl border border-[var(--line-strong)] bg-[var(--surface-strong)] backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--line)]">
              <Search className="w-4 h-4 text-[var(--ink-3)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                placeholder="Type a project, section, or action... (e.g. FocusForge, Sentinel, Anthem)"
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="max-h-[320px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center text-xs text-[var(--ink-3)]">
                  No matching commands found.
                </li>
              ) : (
                filtered.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      onMouseEnter={() => setSelectedIdx(idx)}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        idx === selectedIdx
                          ? "bg-[var(--brand-soft)] text-[var(--ink)]"
                          : "text-[var(--ink-2)] hover:bg-[var(--bg)]/50"
                      }`}
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="flex items-center gap-2 font-mono-code text-[10px] text-[var(--ink-3)]">
                        {item.group}
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </button>
                  </li>
                ))
              )}
            </ul>

            <div className="px-5 py-2.5 border-t border-[var(--line)] font-mono-code text-[10px] text-[var(--ink-3)] flex justify-between">
              <span>Navigate: ↑ ↓</span>
              <span>Select: Enter</span>
              <span>Close: Esc</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DemoViewerModal({
  demo,
  onClose,
}: {
  demo: { url: string; title: string } | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {demo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1180px] h-[86vh] rounded-3xl border border-[var(--line-strong)] bg-[var(--surface-strong)] overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--line)]">
              <div className="flex items-center gap-2.5">
                <span className="status-dot" />
                <span className="font-serif-display text-sm sm:text-base font-bold text-[var(--ink)]">
                  {demo.title}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close demo"
                className="h-8 w-8 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <iframe
              src={demo.url}
              title={demo.title}
              className="w-full flex-1 bg-white"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LightboxModal({
  item,
  onClose,
}: {
  item: { src: string; caption: string } | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[760px] w-full rounded-3xl overflow-hidden border border-white/20 bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={item.src}
              alt={item.caption}
              className="w-full max-h-[75vh] object-contain"
            />
            <div className="p-4 text-center text-xs sm:text-sm text-white/90 bg-black/70">
              {item.caption}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CustomCursor() {
  const { reducedMotion } = useTheme();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [badge, setBadge] = useState<string>("");

  useEffect(() => {
    if (reducedMotion) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      setBadge(target ? target.getAttribute("data-cursor") || "" : "");
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[60] hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="fixed -top-1 -left-1 h-2 w-2 rounded-full bg-[var(--brand)]"
      />
      <div
        ref={ringRef}
        className={`fixed -top-5 -left-5 h-10 w-10 rounded-full border border-[var(--brand)]/60 flex items-center justify-center transition-[width,height,background-color] duration-200 ${
          badge ? "w-14 h-14 -top-7 -left-7 bg-[var(--brand-soft)] backdrop-blur-sm" : ""
        }`}
      >
        {badge && (
          <span className="font-mono-code text-[9px] font-bold text-[var(--brand-ink)]">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}

export function ToastBanner({ message }: { message: string | null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-[var(--brand)]/40 bg-[var(--surface-strong)] backdrop-blur-xl px-5 py-2.5 text-xs font-semibold text-[var(--ink)] shadow-2xl"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
