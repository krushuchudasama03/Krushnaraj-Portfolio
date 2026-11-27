import React, { useEffect, useRef } from "react";
import { getAccentHex, useTheme } from "../contexts/ThemeContext";

interface LatticeNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  col: number;
  row: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  speed: number;
  offset: number;
}

export function ElasticGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, accent, reducedMotion } = useTheme();
  const themeRef = useRef(theme);
  const accentRef = useRef(accent);

  useEffect(() => {
    themeRef.current = theme;
    accentRef.current = accent;
  }, [theme, accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const spacing = 56;
    let cols = 0;
    let rows = 0;
    let nodes: LatticeNode[] = [];
    let stars: Star[] = [];
    let rafId = 0;

    const mouse = {
      x: -2000,
      y: -2000,
      radius: 175,
      maxForce: 26,
      active: false,
    };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          nodes.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0, col: c, row: r });
        }
      }

      stars = Array.from({ length: 58 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        baseAlpha: Math.random() * 0.45 + 0.15,
        speed: Math.random() * 0.0025 + 0.001,
        offset: Math.random() * Math.PI * 2,
      }));
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === "light";
      const brand = getAccentHex(themeRef.current, accentRef.current);

      // Update nodes with damped harmonic spring physics
      if (!reducedMotion) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const ambientX = Math.cos(time * 0.001 + n.row * 0.16) * 0.4;
          const ambientY = Math.sin(time * 0.0012 + n.col * 0.16) * 0.4;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < mouse.radius && dist > 0) {
              const force = 1 - dist / mouse.radius;
              const angle = Math.atan2(dy, dx);
              const push = force * mouse.maxForce;
              n.vx += Math.cos(angle) * push * 0.18;
              n.vy += Math.sin(angle) * push * 0.18;
            }
          }

          const springX = (n.baseX + ambientX - n.x) * 0.045;
          const springY = (n.baseY + ambientY - n.y) * 0.045;
          n.vx = (n.vx + springX) * 0.88;
          n.vy = (n.vy + springY) * 0.88;
          n.x += n.vx;
          n.y += n.vy;
        }
      }

      // Draw elastic thread lattice
      ctx.lineWidth = 1;
      ctx.strokeStyle = isLight
        ? "rgba(15, 23, 42, 0.055)"
        : "rgba(255, 255, 255, 0.055)";

      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const n = nodes[idx];
          if (c < cols - 1) {
            const right = nodes[idx + 1];
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(right.x, right.y);
          }
          if (r < rows - 1) {
            const down = nodes[idx + cols];
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(down.x, down.y);
          }
        }
      }
      ctx.stroke();

      // Highlight nodes near cursor
      if (mouse.active && !reducedMotion) {
        ctx.fillStyle = brand;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * (isLight ? 0.45 : 0.65);
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }

      // Celestial twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = reducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(time * s.speed + s.offset);
        ctx.globalAlpha = s.baseAlpha * twinkle * (isLight ? 0.35 : 0.85);
        ctx.fillStyle = brand;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    init();
    if (reducedMotion) {
      render(0);
    } else {
      rafId = requestAnimationFrame(render);
    }

    window.addEventListener("resize", init);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
    />
  );
}
