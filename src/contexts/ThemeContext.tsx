import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";
export type AccentColor = "champagne" | "moonstone" | "amethyst" | "aurora";

interface ThemeContextValue {
  theme: ThemeMode;
  accent: AccentColor;
  toggleTheme: () => void;
  setTheme: (t: ThemeMode) => void;
  setAccent: (a: AccentColor) => void;
  reducedMotion: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const ACCENT_HEX: Record<ThemeMode, Record<AccentColor, string>> = {
  light: {
    champagne: "#b5893a",
    moonstone: "#3b63b8",
    amethyst: "#7b52c9",
    aurora: "#138a6d",
  },
  dark: {
    champagne: "#d9b77e",
    moonstone: "#a9bdeb",
    amethyst: "#bba5ee",
    aurora: "#8fd6c1",
  },
};

export function getAccentHex(theme: ThemeMode, accent: AccentColor): string {
  return ACCENT_HEX[theme][accent];
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const attr = document.documentElement.dataset.theme;
      return attr === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  const [accent, setAccentState] = useState<AccentColor>(() => {
    try {
      const attr = document.documentElement.dataset.accent as AccentColor;
      if (attr && ["champagne", "moonstone", "amethyst", "aurora"].includes(attr)) {
        return attr;
      }
    } catch {
      // ignore
    }
    return "champagne";
  });

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("krushnaraj-theme", theme);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", theme === "light" ? "#f8f6f0" : "#080d1a");
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try {
      localStorage.setItem("krushnaraj-accent", accent);
    } catch {
      // ignore
    }
  }, [accent]);

  const toggleTheme = () => setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  const setTheme = (t: ThemeMode) => setThemeState(t);
  const setAccent = (a: AccentColor) => setAccentState(a);

  return (
    <ThemeContext.Provider
      value={{ theme, accent, toggleTheme, setTheme, setAccent, reducedMotion }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
