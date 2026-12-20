"use client";

import { useEffect, useRef } from "react";
import { usePointerFx } from "./useMedia";

/**
 * 3D perspective tilt toward the pointer with a moving glare highlight.
 * Springs back on leave. Inert for touch / coarse pointers and reduced motion.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  maxTilt?: number;
  /** Show the soft glare highlight. Glare inherits the wrapper's border radius (set `rounded-*` in className). */
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const enabled = usePointerFx();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    // normalized target / current: x,y in [-1,1], g = glare strength 0..1
    const target = { x: 0, y: 0, g: 0 };
    const cur = { x: 0, y: 0, g: 0 };
    const vel = { x: 0, y: 0 };
    let raf = 0;

    const apply = () => {
      el.style.transform = `perspective(900px) rotateX(${(-cur.y * maxTilt).toFixed(3)}deg) rotateY(${(cur.x * maxTilt).toFixed(3)}deg)`;
      const g = glareRef.current;
      if (g) {
        g.style.opacity = cur.g.toFixed(3);
        g.style.setProperty("--gx", `${((cur.x + 1) * 50).toFixed(2)}%`);
        g.style.setProperty("--gy", `${((cur.y + 1) * 50).toFixed(2)}%`);
      }
    };

    const tick = () => {
      // critically-damped-ish spring
      const stiff = 0.12;
      const damp = 0.72;
      vel.x = (vel.x + (target.x - cur.x) * stiff) * damp;
      vel.y = (vel.y + (target.y - cur.y) * stiff) * damp;
      cur.x += vel.x;
      cur.y += vel.y;
      cur.g += (target.g - cur.g) * 0.12;
      apply();
      const settled =
        Math.abs(target.x - cur.x) < 0.001 &&
        Math.abs(target.y - cur.y) < 0.001 &&
        Math.abs(vel.x) + Math.abs(vel.y) < 0.0005 &&
        Math.abs(target.g - cur.g) < 0.002;
      if (settled) {
        cur.x = target.x;
        cur.y = target.y;
        cur.g = target.g;
        apply();
        raf = 0;
        if (target.x === 0 && target.y === 0) el.style.transform = "";
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    let rect: DOMRect | null = null;
    const onEnter = () => {
      // measure untransformed box once per hover
      const prev = el.style.transform;
      el.style.transform = "";
      rect = el.getBoundingClientRect();
      el.style.transform = prev;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!rect) onEnter();
      const r = rect!;
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      target.g = 1;
      kick();
    };
    const onLeave = () => {
      rect = null;
      target.x = target.y = target.g = 0;
      kick();
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
      el.style.transform = "";
    };
  }, [enabled, maxTilt]);

  return (
    <div
      ref={ref}
      className={`relative [transform-style:preserve-3d] will-change-transform ${className}`}
    >
      {children}
      {glare && enabled && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] mix-blend-soft-light"
          style={{
            opacity: 0,
            background:
              "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.35), rgba(124,156,255,0.12) 30%, transparent 60%)",
          }}
        />
      )}
    </div>
  );
}
