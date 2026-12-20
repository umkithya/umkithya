"use client";

import { useEffect, useRef } from "react";
import { usePointerFx } from "./useMedia";

/**
 * Page-wide, subtle brand-tinted spotlight that eases after the cursor.
 * Mount once (e.g. in the page or layout). Hidden on touch and reduced motion.
 */
export default function CursorGlow({
  size = 640,
  opacity = 0.09,
  className = "",
}: {
  /** Diameter in px. */
  size?: number;
  /** Peak opacity of the brand tint. */
  opacity?: number;
  className?: string;
}) {
  const enabled = usePointerFx();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let seen = false;
    let raf = 0;

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      el.style.transform = `translate3d(${(cur.x - size / 2).toFixed(1)}px, ${(cur.y - size / 2).toFixed(1)}px, 0)`;
      const settled = Math.abs(target.x - cur.x) < 0.3 && Math.abs(target.y - cur.y) < 0.3;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        seen = true;
        cur.x = target.x;
        cur.y = target.y;
      }
      el.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, size]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-30 overflow-hidden ${className}`}>
      <div
        ref={ref}
        className="absolute left-0 top-0 rounded-full transition-opacity duration-500 will-change-transform"
        style={{
          width: size,
          height: size,
          opacity: 0,
          background: `radial-gradient(circle, rgba(124,156,255,${opacity}) 0%, rgba(125,211,252,${opacity * 0.4}) 35%, transparent 70%)`,
        }}
      />
    </div>
  );
}
