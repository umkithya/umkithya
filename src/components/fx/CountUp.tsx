"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "./useMedia";

// useLayoutEffect warns during SSR in some setups; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function parse(value: string | number) {
  const s = String(value);
  const m = s.match(/^(\D*?)(-?\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const raw = m[2].replace(/,/g, "");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { prefix: m[1], num: parseFloat(raw), suffix: m[3], decimals, grouped: m[2].includes(",") };
}

/**
 * Counts a stat like "5+", "10+", "$1,200", "99.9%" up from 0 when scrolled into view.
 * Prefix/suffix are preserved. Static HTML and reduced motion show the final value.
 */
export default function CountUp({
  value,
  duration = 1600,
  className = "",
}: {
  value: string | number;
  /** Animation length in ms. */
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const finalText = String(value);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    const p = parse(value);
    if (!el || !p || reduced) {
      if (el) el.textContent = finalText;
      return;
    }

    const fmt = (n: number) => {
      const fixed = n.toFixed(p.decimals);
      const body = p.grouped ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: p.decimals }) : fixed;
      return `${p.prefix}${body}${p.suffix}`;
    };

    let raf = 0;
    el.textContent = fmt(0);

    const run = () => {
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - k, 4); // easeOutQuart
        el.textContent = k < 1 ? fmt(p.num * eased) : finalText;
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = finalText;
    };
  }, [value, duration, reduced, finalText]);

  return (
    <span className={`tabular-nums ${className}`}>
      <span className="sr-only">{finalText}</span>
      <span key={finalText} ref={ref} aria-hidden="true">
        {finalText}
      </span>
    </span>
  );
}
