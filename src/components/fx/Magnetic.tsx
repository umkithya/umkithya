"use client";

import { useEffect, useRef } from "react";
import { usePointerFx } from "./useMedia";

// Leave room between neighboring buttons, even as one springs back.
const MAX_TRAVEL = 4;

/**
 * Pulls its child slightly toward the cursor on hover, then springs back.
 * Only transforms the wrapper, so links/buttons inside keep working. No-op on touch / reduced motion.
 */
export default function Magnetic({
  children,
  className = "",
  strength = 0.08,
  radius = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Fraction of the cursor offset applied as translation (0..1). */
  strength?: number;
  /** Extra activation distance (px) around the element's box. */
  radius?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = usePointerFx();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const pointer = { x: 0, y: 0, has: false };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      // read layout first (rect minus our own translation), then write once
      const r = el.getBoundingClientRect();
      const left = r.left - cur.x;
      const top = r.top - cur.y;
      let tx = 0;
      let ty = 0;
      if (pointer.has) {
        const cx = left + r.width / 2;
        const cy = top + r.height / 2;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const inX = Math.abs(dx) < r.width / 2 + radius;
        const inY = Math.abs(dy) < r.height / 2 + radius;
        if (inX && inY) {
          const pull = Math.min(strength, MAX_TRAVEL / Math.max(1, Math.hypot(dx, dy)));
          tx = dx * pull;
          ty = dy * pull;
        }
      }
      cur.x += (tx - cur.x) * 0.18;
      cur.y += (ty - cur.y) * 0.18;
      const done = Math.abs(tx - cur.x) < 0.05 && Math.abs(ty - cur.y) < 0.05;
      if (done) {
        cur.x = tx;
        cur.y = ty;
      }
      el.style.transform = cur.x || cur.y ? `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)` : "";
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.has = true;
      kick();
    };
    const onLeave = () => {
      pointer.has = false;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [enabled, strength, radius]);

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </span>
  );
}
