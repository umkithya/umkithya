"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToId } from "./clipboard";

export type TocItem = { id: string; text: string };

// Headings count as "reached" once their top passes this line (just below the nav pill).
const ACTIVE_LINE = 140;

function useActiveHeading(items: TocItem[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const pick = () => {
      let current: string | null = null;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= ACTIVE_LINE) current = el.id;
        else break;
      }
      setActive(current);
    };
    // Any heading crossing the top band re-evaluates which section we're in.
    const io = new IntersectionObserver(pick, {
      rootMargin: `0px 0px -${100 - 25}% 0px`,
      threshold: [0, 1],
    });
    els.forEach((el) => io.observe(el));
    // Fast scrolls can skip IO callbacks entirely; a cheap scrollend check keeps it honest.
    window.addEventListener("scrollend", pick);
    return () => {
      io.disconnect();
      window.removeEventListener("scrollend", pick);
    };
  }, [items]);

  return active;
}

function TocLinks({ items, active, onNavigate }: { items: TocItem[]; active?: string | null; onNavigate?: () => void }) {
  return (
    <ol className="space-y-0.5">
      {items.map((it, i) => {
        const on = active === it.id;
        return (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={on ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(it.id);
                onNavigate?.();
              }}
              className={`group flex gap-3 rounded-lg py-1.5 pl-3 pr-2 text-sm leading-snug transition-colors motion-reduce:transition-none ${
                on ? "text-white" : "text-mute hover:text-white"
              }`}
            >
              <span className={`font-mono text-[11px] tabular-nums pt-0.5 ${on ? "text-brand" : "text-white/25 group-hover:text-white/50"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{it.text}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Sticky left-gutter TOC for very wide screens, with the current section highlighted. */
export function TocSidebar({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items);
  const activeIndex = items.findIndex((i) => i.id === active);

  return (
    <nav aria-label="Table of contents" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6">
      <p className="mb-3 pl-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">On this page</p>
      <div className="relative">
        {/* rail + sliding indicator */}
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
        <span
          aria-hidden
          className="absolute left-0 w-px bg-gradient-to-b from-brand via-sky-300 to-emerald-300 transition-all duration-300 motion-reduce:transition-none"
          style={{
            top: 0,
            height: activeIndex < 0 ? 0 : `${((activeIndex + 1) / items.length) * 100}%`,
          }}
        />
        <TocLinks items={items} active={active} />
      </div>
    </nav>
  );
}

/** Collapsible "On this page" block for narrower screens. */
export function TocInline({ items }: { items: TocItem[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={ref} className="group/toc mt-8 rounded-2xl border border-line bg-panel/70 open:bg-panel">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-brand" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M2.5 4h11M2.5 8h7M2.5 12h9" strokeLinecap="round" />
          </svg>
          <span className="font-medium text-white">On this page</span>
          <span className="font-mono text-xs text-mute">{items.length} sections</span>
        </span>
        <svg
          viewBox="0 0 16 16"
          className="h-4 w-4 text-mute transition-transform group-open/toc:rotate-180 motion-reduce:transition-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
        >
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="border-t border-line px-2 py-3">
        <TocLinks
          items={items}
          onNavigate={() => {
            if (ref.current) ref.current.open = false;
          }}
        />
      </div>
    </details>
  );
}
