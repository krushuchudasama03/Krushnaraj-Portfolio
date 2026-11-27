import React, { useRef, useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";

interface SpotlightTileProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  borderBeam?: boolean;
}

/**
 * Aceternity UI / Magic UI inspired Spotlight + subtle Border Beam card.
 * Tracks cursor position via GPU-friendly radial gradient without layout thrashing.
 */
export function SpotlightTile({
  children,
  className = "",
  spotlightColor,
  borderBeam = false,
  onMouseMove,
  onMouseLeave,
  ...props
}: SpotlightTileProps) {
  const { reducedMotion } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -500, y: -500, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!reducedMotion && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        opacity: 1,
      });
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setPos((p) => ({ ...p, opacity: 0 }));
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`glass-tile relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Cursor Spotlight Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, ${
            spotlightColor || "var(--brand-soft)"
          }, transparent 45%)`,
        }}
      />

      {/* Optional Subtle Top Specular Hairline */}
      {borderBeam && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--brand)] to-transparent opacity-60"
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
