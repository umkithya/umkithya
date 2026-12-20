"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useMedia";

const UPPER = "ABCDEFGHIJKLNOPRSTUVXYZ0123456789$*<>/=+"; // wide glyphs (M, W, %, #, &) left out
const LOWER = "abcdefghijklnopqrstuvxyz0123456789*<>/=+";

/**
 * Cycles through `words` with a hacker-style scramble transition.
 * Width is reserved for the longest word (no layout shift). Screen readers get the full list once.
 */
export default function ScrambleText({
  words,
  interval = 2600,
  className = "",
  scrambleClassName = "text-brand",
}: {
  words: string[];
  /** ms each word stays on screen (scramble time included). */
  interval?: number;
  className?: string;
  /** Applied to not-yet-resolved scrambled characters. */
  scrambleClassName?: string;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const key = words.join("\u0000");

  useEffect(() => {
    const el = textRef.current;
    const list = key.split("\u0000");
    if (!el || list.length < 2) return;

    let index = 0;
    let raf = 0;
    let timer = 0;

    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const scrambleTo = (next: string) => {
      const from = el.textContent ?? "";
      const len = Math.max(from.length, next.length);
      // each char gets a random start/end window (in frames)
      const queue = Array.from({ length: len }, (_, i) => {
        const start = Math.floor(Math.random() * 12);
        const end = start + 10 + Math.floor(Math.random() * 14) + i;
        return { from: from[i] ?? "", to: next[i] ?? "", start, end, ch: "" };
      });
      let frame = 0;
      let lastT = 0;
      const step = (t: number) => {
        // ~40fps character updates feel more "terminal" than 120fps
        if (t - lastT < 24) {
          raf = requestAnimationFrame(step);
          return;
        }
        lastT = t;
        let html = "";
        let done = 0;
        for (const q of queue) {
          if (frame >= q.end) {
            done++;
            html += esc(q.to);
          } else if (frame >= q.start) {
            if (!q.ch || Math.random() < 0.3) {
              // match the target letter case so glyph widths stay close to the real word
              const set = q.to && q.to === q.to.toUpperCase() && q.to !== q.to.toLowerCase() ? UPPER : LOWER;
              q.ch = set[Math.floor(Math.random() * set.length)];
            }
            html += q.to === " " ? " " : `<span class="${scrambleClassName}">${esc(q.ch)}</span>`;
          } else {
            html += esc(q.from);
          }
        }
        el.innerHTML = html;
        frame++;
        raf = done === queue.length ? 0 : requestAnimationFrame(step);
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(step);
    };

    const advance = () => {
      if (document.hidden) return; // don't burn cycles in a background tab
      index = (index + 1) % list.length;
      if (reduced) el.textContent = list[index];
      else scrambleTo(list[index]);
    };

    el.textContent = list[0];
    timer = window.setInterval(advance, Math.max(800, interval));
    return () => {
      window.clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, [key, interval, reduced, scrambleClassName]);

  const first = words[0] ?? "";

  return (
    <span className={`relative inline-grid whitespace-nowrap align-baseline ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      {/* invisible sizers reserve the widest word */}
      {words.map((w) => (
        <span key={w} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      {/* absolutely positioned so scrambled glyphs can never widen the reserved box */}
      <span key={key} ref={textRef} aria-hidden="true" className="absolute left-0 top-0">
        {first}
      </span>
    </span>
  );
}
