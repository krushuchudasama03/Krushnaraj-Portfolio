import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, Sun, Moon, X } from "lucide-react";
import { AccentColor, useTheme } from "../contexts/ThemeContext";
import { MetalButton } from "@/components/ui/liquid-glass-button";

const NAV_ITEMS = [
  { id: "top", label: "Architect" },
  { id: "younglancers", label: "Younglancers" },
  { id: "conveyor-section", label: "3D Conveyor" },
  { id: "projects", label: "Shipped" },
  { id: "anthem", label: "Anthem" },
  { id: "heritage", label: "Heritage" },
  { id: "moments", label: "Moments" },
  { id: "speaking", label: "Honors" },
  { id: "faq", label: "FAQ" },
];

const ACCENTS: { id: AccentColor; label: string; dot: string }[] = [
  { id: "champagne", label: "Champagne Gold", dot: "#d9b77e" },
  { id: "moonstone", label: "Moonstone Blue", dot: "#a9bdeb" },
  { id: "amethyst", label: "Amethyst Violet", dot: "#bba5ee" },
  { id: "aurora", label: "Aurora Emerald", dot: "#8fd6c1" },
];

interface NavbarProps {
  onOpenCmd: () => void;
  onScrollTo: (id: string) => void;
}

export function Navbar({ onOpenCmd, onScrollTo }: NavbarProps) {
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  const [activeId, setActiveId] = useState("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-[1280px] pointer-events-auto rounded-full border border-[var(--line)] bg-[var(--surface-strong)]/85 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(0,0,0,0.2)] px-4 sm:px-5 h-[58px] flex items-center justify-between gap-3 transition-colors duration-300">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("top")}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
            aria-label="Krushnarajsinh Chudasama, back to top"
          >
            <span className="font-serif-display text-sm sm:text-base font-extrabold tracking-[0.14em] text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors">
              KRUSHNARAJ
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--brand)]/35 bg-[var(--brand-soft)] px-2 py-0.5 font-mono-code text-[10px] font-semibold tracking-widest text-[var(--brand-ink)]">
              MIDNIGHT
            </span>
          </button>

          {/* Desktop Navigation with Motion layoutId Pill */}
          <nav
            className="hidden xl:flex items-center gap-0.5 rounded-full border border-[var(--line)] bg-[var(--bg)]/45 p-1"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-3)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--brand-soft)] border border-[var(--brand)]/30"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2">
            {/* Accent Palette Switcher */}
            <div
              className="hidden md:flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)]/50 px-2.5 py-1.5"
              role="radiogroup"
              aria-label="Accent Palette Switcher"
            >
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAccent(a.id)}
                  aria-label={a.label}
                  title={a.label}
                  className={`h-3.5 w-3.5 rounded-full transition-transform cursor-pointer ${
                    accent === a.id
                      ? "scale-125 ring-2 ring-[var(--ink)] ring-offset-1 ring-offset-[var(--bg)]"
                      : "opacity-70 hover:opacity-100 hover:scale-110"
                  }`}
                  style={{ backgroundColor: a.dot }}
                />
              ))}
            </div>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCmd}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/50 px-3 py-1.5 text-xs text-[var(--ink-2)] hover:border-[var(--brand)]/40 hover:text-[var(--ink)] transition-colors cursor-pointer"
              aria-label="Search portfolio and shortcuts"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[10px] border border-[var(--line)]">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/50 text-[var(--ink)] hover:border-[var(--brand)]/40 transition-colors cursor-pointer"
              aria-label={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
              title={theme === "light" ? "Switch to Midnight Dark" : "Switch to Daylight Light"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[var(--brand)]" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--ink)]" />
              )}
            </button>

            {/* Primary CTA */}
            <div className="hidden sm:block">
              <MetalButton
                variant={accent === "champagne" ? "gold" : "primary"}
                onClick={() => handleNavClick("contact")}
                className="h-9 px-4 text-xs rounded-full"
              >
                Let&apos;s Build
              </MetalButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/50 text-[var(--ink)] cursor-pointer"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-[76px] z-50 rounded-3xl border border-[var(--line)] bg-[var(--surface-strong)] backdrop-blur-2xl p-5 shadow-2xl xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    activeId === item.id
                      ? "bg-[var(--brand-soft)] text-[var(--brand-ink)] border border-[var(--brand)]/30"
                      : "text-[var(--ink-2)] hover:bg-[var(--bg)]/50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAccent(a.id)}
                    aria-label={a.label}
                    className={`h-5 w-5 rounded-full ${
                      accent === a.id ? "ring-2 ring-[var(--ink)]" : "opacity-70"
                    }`}
                    style={{ backgroundColor: a.dot }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCmd();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-xs text-[var(--ink-2)]"
              >
                <Search className="w-3.5 h-3.5" /> Search ⌘K
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
