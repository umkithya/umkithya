"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useMedia";

type Point = { x: number; y: number; vx: number; vy: number; r: number; hue: number };

const LINK_DIST = 120; // px, max distance for a point-to-point link
const POINTER_RADIUS = 180; // px, pointer influence radius
const BASE_SPEED = 0.18; // px per frame at 60fps

/**
 * Drifting constellation of points with faint links that lean toward the pointer.
 * Fills its nearest positioned parent (give the parent `relative`).
 */
export default function ConstellationCanvas({
  className = "",
  density = 1,
  maxPoints = 140,
}: {
  className?: string;
  /** Multiplier on points-per-area (1 = ~1 point per 10,000 px²). */
  density?: number;
  maxPoints?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let points: Point[] = [];
    let raf = 0;
    let onScreen = true;
    let last = 0;
    const pointer = { cx: -9999, cy: -9999, active: false };
    const smooth = { x: -9999, y: -9999 };

    const seed = () => {
      const target = Math.min(maxPoints, Math.round(((w * h) / 10000) * density));
      // keep existing points where possible so resizes don't "pop"
      points = points.filter((p) => p.x <= w && p.y <= h).slice(0, target);
      while (points.length < target) {
        const a = Math.random() * Math.PI * 2;
        const s = BASE_SPEED * (0.4 + Math.random() * 0.8);
        points.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          r: 0.6 + Math.random() * 1.2,
          hue: 205 + Math.random() * 25, // sky -> brand blue
        });
      }
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = (step: number) => {
      // single layout read per frame, before any drawing
      const rect = canvas.getBoundingClientRect();
      const px = pointer.cx - rect.left;
      const py = pointer.cy - rect.top;
      const inside = pointer.active && px > -POINTER_RADIUS && py > -POINTER_RADIUS && px < w + POINTER_RADIUS && py < h + POINTER_RADIUS;

      if (inside) {
        if (smooth.x < -9000) {
          smooth.x = px;
          smooth.y = py;
        }
        smooth.x += (px - smooth.x) * 0.15 * step;
        smooth.y += (py - smooth.y) * 0.15 * step;
      } else {
        smooth.x = smooth.y = -9999;
      }
      const hasPointer = smooth.x > -9000;

      // physics
      for (const p of points) {
        if (hasPointer && step > 0) {
          const dx = smooth.x - p.x;
          const dy = smooth.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < POINTER_RADIUS && d > 1) {
            const f = (1 - d / POINTER_RADIUS) * 0.012 * step;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        // ease speed back toward the cruising speed
        const sp = Math.hypot(p.vx, p.vy) || 1;
        const k = 1 + (BASE_SPEED / sp - 1) * 0.02 * step;
        p.vx *= k;
        p.vy *= k;
        p.x += p.vx * step;
        p.y += p.vy * step;
        // wrap with a small margin
        if (p.x < -10) p.x = w + 10;
        else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        else if (p.y > h + 10) p.y = -10;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;

      // links
      const n = points.length;
      for (let i = 0; i < n; i++) {
        const a = points[i];
        for (let j = i + 1; j < n; j++) {
          const b = points[j];
          const dx = a.x - b.x;
          if (dx > LINK_DIST || dx < -LINK_DIST) continue;
          const dy = a.y - b.y;
          if (dy > LINK_DIST || dy < -LINK_DIST) continue;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d > LINK_DIST) continue;
          let alpha = (1 - d / LINK_DIST) * 0.14;
          let near = 0;
          if (hasPointer) {
            const mx = (a.x + b.x) / 2 - smooth.x;
            const my = (a.y + b.y) / 2 - smooth.y;
            near = Math.max(0, 1 - Math.hypot(mx, my) / POINTER_RADIUS);
            alpha += near * (1 - d / LINK_DIST) * 0.45;
          }
          ctx.strokeStyle = near > 0.05 ? `rgba(170,200,255,${alpha})` : `rgba(124,156,255,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // pointer spokes
      if (hasPointer) {
        for (const p of points) {
          const d = Math.hypot(p.x - smooth.x, p.y - smooth.y);
          if (d < POINTER_RADIUS * 0.8) {
            ctx.strokeStyle = `rgba(125,211,252,${(1 - d / (POINTER_RADIUS * 0.8)) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(smooth.x, smooth.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // points
      for (const p of points) {
        let glow = 0;
        if (hasPointer) glow = Math.max(0, 1 - Math.hypot(p.x - smooth.x, p.y - smooth.y) / POINTER_RADIUS);
        ctx.fillStyle = `hsla(${p.hue}, 100%, ${74 + glow * 16}%, ${0.45 + glow * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + glow * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (t: number) => {
      const dt = last ? Math.min(t - last, 50) : 16.67;
      last = t;
      draw(dt / 16.67);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduced || raf || !onScreen || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    draw(0);

    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw(0);
    });
    ro.observe(parent);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.cx = e.clientX;
      pointer.cy = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced, density, maxPoints]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
