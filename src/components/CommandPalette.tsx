"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { profile } from "@/data/profile";
import { products } from "@/data/products";
import { sortedPosts } from "@/data/posts";
import { basePath } from "@/lib/base";

/** Dispatch `window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))` to open the palette. */
export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

/* ------------------------------------------------------------------ icons */

const paths: Record<string, ReactNode> = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  box: (
    <>
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2.5z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20" />
    </>
  ),
  doc: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </>
  ),
  send: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />,
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  telegram: <path d="m21.5 3.5-19 7.3c-.9.4-.9 1.6.1 1.9l4.7 1.5 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.8 3.6c.7.5 1.7.1 1.9-.8l3.1-15.6c.2-1-.8-1.8-1.9-1.4zM7.3 14.2l10.3-6.6-7.9 8" />,
  link: <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  check: <path d="m5 12 5 5L20 7" />,
};

function Icon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name] ?? paths.link}
    </svg>
  );
}

/* ------------------------------------------------------------------ items */

type Group = "Navigate" | "Blog posts" | "Products" | "Actions";

type Item = {
  id: string;
  group: Group;
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  run: Runner;
};

type Runner =
  | { kind: "route"; href: string }
  | { kind: "external"; href: string }
  | { kind: "mailto" }
  | { kind: "copy-email" };

const GROUP_ORDER: Group[] = ["Navigate", "Actions", "Products", "Blog posts"];

const socialIcon = (label: string) => {
  const l = label.toLowerCase();
  return l.includes("github") ? "github" : l.includes("linkedin") ? "linkedin" : l.includes("telegram") ? "telegram" : "link";
};

type Draft = Omit<Item, "group">;
const tag = (group: Group, list: Draft[]): Item[] => list.map((it) => ({ ...it, group }));

function buildItems(): Item[] {
  const nav: Draft[] = [
    { id: "nav-home", label: "Home", hint: "/", keywords: "start landing index top", icon: <Icon name="home" />, run: { kind: "route", href: "/" } },
    { id: "nav-products", label: "Products", hint: "/#products", keywords: "apps software shop", icon: <Icon name="box" />, run: { kind: "route", href: "/#products" } },
    { id: "nav-work", label: "Work", hint: "/#work", keywords: "experience career jobs case study projects", icon: <Icon name="briefcase" />, run: { kind: "route", href: "/#work" } },
    { id: "nav-about", label: "About", hint: "/#about", keywords: "bio skills me profile", icon: <Icon name="user" />, run: { kind: "route", href: "/#about" } },
    { id: "nav-contact", label: "Contact", hint: "/#contact", keywords: "hire email reach message", icon: <Icon name="mail" />, run: { kind: "route", href: "/#contact" } },
    { id: "nav-blog", label: "Blog", hint: "/blog", keywords: "posts articles writing notes", icon: <Icon name="book" />, run: { kind: "route", href: "/blog/" } },
  ];

  const actions: Draft[] = [
    {
      id: "act-copy-email",
      label: "Copy email address",
      hint: profile.email,
      keywords: "clipboard contact mail",
      icon: <Icon name="copy" />,
      run: { kind: "copy-email" },
    },
    {
      id: "act-send-email",
      label: "Send an email",
      hint: "mailto",
      keywords: "contact hire message write",
      icon: <Icon name="send" />,
      run: { kind: "mailto" },
    },
    ...profile.socials.map<Draft>((s) => ({
      id: `act-social-${s.label.toLowerCase()}`,
      label: `Open ${s.label}`,
      hint: s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      keywords: `social profile external ${s.label}`,
      icon: <Icon name={socialIcon(s.label)} />,
      run: { kind: "external", href: s.href },
    })),
  ];

  const productItems: Draft[] = products.map((p) => ({
    id: `product-${p.slug}`,
    label: p.name,
    hint: p.status,
    keywords: `${p.tagline} ${p.platforms.join(" ")} ${p.tech.join(" ")}`,
    icon: (
      <span
        className={`grid h-full w-full place-items-center rounded-md bg-gradient-to-br ${p.accent} font-mono text-[9px] font-semibold text-white`}
      >
        {p.icon}
      </span>
    ),
    run: { kind: "route", href: `/products/${p.slug}/` },
  }));

  const postItems: Draft[] = sortedPosts.map((p) => ({
    id: `post-${p.slug}`,
    label: p.title,
    hint: p.tags.slice(0, 2).join(" · "),
    keywords: `${p.tags.join(" ")} ${p.excerpt}`,
    icon: <Icon name="doc" />,
    run: { kind: "route", href: `/blog/${p.slug}/` },
  }));

  return [
    ...tag("Navigate", nav),
    ...tag("Actions", actions),
    ...tag("Products", productItems),
    ...tag("Blog posts", postItems),
  ];
}

/* ------------------------------------------------------------------ matching */

type Match = { item: Item; score: number; marks: Set<number> };

/** Greedy subsequence match; returns matched indices or null. */
function subsequence(hay: string, needle: string, from = 0): number[] | null {
  const out: number[] = [];
  let j = 0;
  for (let i = from; i < hay.length && j < needle.length; i++) {
    if (hay[i] === needle[j]) {
      out.push(i);
      j++;
    }
  }
  return j === needle.length ? out : null;
}

function matchItem(item: Item, tokens: string[]): Match | null {
  if (tokens.length === 0) return { item, score: 0, marks: new Set() };
  const label = item.label.toLowerCase();
  const extra = `${item.hint ?? ""} ${item.keywords ?? ""} ${item.group}`.toLowerCase();
  const marks = new Set<number>();
  let score = 0;

  for (const t of tokens) {
    const idx = label.indexOf(t);
    if (idx !== -1) {
      const wordStart = idx === 0 || /[\s\-&·:]/.test(label[idx - 1]);
      score += idx === 0 ? 100 : wordStart ? 70 : 50;
      for (let k = 0; k < t.length; k++) marks.add(idx + k);
      continue;
    }
    const sub = subsequence(label, t);
    if (sub) {
      // tighter subsequences score higher
      const spread = sub[sub.length - 1] - sub[0] + 1;
      const wordStarts = sub.filter((i) => i === 0 || /[\s\-&·:]/.test(label[i - 1])).length;
      score += 20 + Math.max(0, 15 - (spread - t.length)) + wordStarts * 8;
      sub.forEach((i) => marks.add(i));
      continue;
    }
    if (extra.includes(t)) {
      score += 10;
      continue;
    }
    return null;
  }
  return { item, score, marks };
}

function Highlight({ text, marks }: { text: string; marks: Set<number> }) {
  if (marks.size === 0) return <>{text}</>;
  const segments: { text: string; marked: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const marked = marks.has(i);
    const last = segments[segments.length - 1];
    if (last && last.marked === marked) last.text += text[i];
    else segments.push({ text: text[i], marked });
  }
  return (
    <>
      {segments.map((seg, i) =>
        seg.marked ? (
          <mark key={i} className="rounded-[3px] bg-transparent font-semibold text-brand">
            {seg.text}
          </mark>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  );
}

/* ------------------------------------------------------------------ helpers */

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const normalizePath = (p: string | null) => {
  const s = (p ?? "/").replace(/\/+$/, "");
  return s === "" ? "/" : s;
};

/* ------------------------------------------------------------------ component */

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [isMac, setIsMac] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const overflowRef = useRef<{ overflow: string; paddingRight: string } | null>(null);

  const uid = useId().replace(/:/g, "");
  const titleId = `cp-title-${uid}`;
  const listId = `cp-list-${uid}`;
  const optionId = (id: string) => `cp-opt-${uid}-${id}`;

  const items = useMemo(() => buildItems(), []);

  /* ---- derived results */
  const groups = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = items.map((it) => matchItem(it, tokens)).filter((m): m is Match => m !== null);
    return GROUP_ORDER.map((g) => {
      const inGroup = matches.filter((m) => m.item.group === g);
      if (tokens.length) inGroup.sort((a, b) => b.score - a.score);
      return { group: g, matches: inGroup };
    }).filter((g) => g.matches.length > 0);
  }, [items, query]);

  // When searching, float the group holding the best hit to the top.
  const orderedGroups = useMemo(() => {
    if (!query.trim()) return groups;
    return [...groups].sort((a, b) => (b.matches[0]?.score ?? 0) - (a.matches[0]?.score ?? 0));
  }, [groups, query]);

  const flat = useMemo(() => orderedGroups.flatMap((g) => g.matches), [orderedGroups]);
  const activeIndex = flat.length === 0 ? -1 : Math.min(active, flat.length - 1);
  const activeItem = activeIndex >= 0 ? flat[activeIndex].item : null;
  const activeOptionId = activeItem ? optionId(activeItem.id) : undefined;
  const indexById = useMemo(() => new Map(flat.map((m, i) => [m.item.id, i])), [flat]);

  /* ---- open / close */
  const unlockScroll = useCallback(() => {
    if (!overflowRef.current) return;
    document.body.style.overflow = overflowRef.current.overflow;
    document.body.style.paddingRight = overflowRef.current.paddingRight;
    overflowRef.current = null;
  }, []);

  const openPalette = useCallback(() => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    setActive(0);
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent));
    setOpen(true);
  }, []);

  const closePalette = useCallback(
    (restoreFocus = true) => {
      setOpen(false);
      unlockScroll();
      const el = restoreFocusRef.current;
      restoreFocusRef.current = null;
      if (restoreFocus && el && el.isConnected) el.focus({ preventScroll: true });
    },
    [unlockScroll],
  );

  /* ---- global shortcuts + custom event */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closePalette();
        else openPalette();
      }
    };
    const onOpen = () => {
      if (!open) openPalette();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    };
  }, [open, openPalette, closePalette]);

  /* ---- body scroll lock + focus input */
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    overflowRef.current = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    inputRef.current?.focus({ preventScroll: true });
    return unlockScroll;
  }, [open, unlockScroll]);

  /* ---- keep active option in view */
  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest" });
  }, [open, activeOptionId]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  /* ---- actions */
  const showToast = (msg: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  };

  const navigate = (href: string) => {
    const [path, hash] = href.split("#");
    const onSamePage = normalizePath(pathname) === normalizePath(path || "/");
    if (onSamePage) {
      const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
      const target = hash ? document.getElementById(hash) : null;
      requestAnimationFrame(() => {
        if (target) target.scrollIntoView({ behavior, block: "start" });
        else window.scrollTo({ top: 0, behavior });
      });
      const url = `${basePath}${normalizePath(path || "/") === "/" ? "/" : `${normalizePath(path)}/`}${hash ? `#${hash}` : ""}`;
      window.history.pushState(null, "", url);
      return;
    }
    router.push(href);
  };

  const runItem = async (item: Item) => {
    const r = item.run;
    // Navigation moves focus naturally; don't yank it back to the trigger.
    closePalette(r.kind !== "route");
    switch (r.kind) {
      case "route":
        navigate(r.href);
        break;
      case "external":
        window.open(r.href, "_blank", "noopener,noreferrer");
        break;
      case "mailto":
        window.location.href = `mailto:${profile.email}`;
        break;
      case "copy-email": {
        const ok = await copyText(profile.email);
        showToast(ok ? `Copied! ${profile.email}` : "Couldn't copy — select it manually");
        break;
      }
    }
  };

  const move = (delta: number) => {
    if (flat.length === 0) return;
    setActive((((activeIndex + delta) % flat.length) + flat.length) % flat.length);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
        if (flat.length && !query) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (flat.length && !query) {
          e.preventDefault();
          setActive(flat.length - 1);
        }
        break;
      case "PageDown":
        e.preventDefault();
        move(5);
        break;
      case "PageUp":
        e.preventDefault();
        move(-5);
        break;
      case "Enter":
        e.preventDefault();
        if (activeItem) void runItem(activeItem);
        break;
      case "Escape":
        e.preventDefault();
        if (query) {
          setQuery("");
          setActive(0);
        } else closePalette();
        break;
      case "Tab":
        // Only one focusable element: keep focus trapped in the dialog.
        e.preventDefault();
        move(e.shiftKey ? -1 : 1);
        break;
    }
  };

  /* ---- render */
  const toastNode = toast ? (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-6 z-[110] flex justify-center px-4 pointer-events-none"
    >
      <div className="flex items-center gap-2 rounded-full border border-line bg-panel/95 px-4 py-2 text-sm text-white shadow-2xl shadow-black/50 backdrop-blur-xl motion-safe:animate-[cp-toast_200ms_ease-out]">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-brand/20 text-brand">
          <Icon name="check" className="h-3 w-3" />
        </span>
        {toast}
      </div>
    </div>
  ) : null;

  const keyframes = (
    <style>{`
      @keyframes cp-fade { from { opacity: 0 } to { opacity: 1 } }
      @keyframes cp-in { from { opacity: 0; transform: translateY(-8px) scale(.97) } to { opacity: 1; transform: none } }
      @keyframes cp-toast { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
    `}</style>
  );

  if (!open) {
    return toastNode ? createPortal(<>{keyframes}{toastNode}</>, document.body) : null;
  }

  const dialog = (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-3 pt-[12vh] sm:px-4 sm:pt-[14vh]">
      {keyframes}
      {/* backdrop */}
      <div
        aria-hidden="true"
        onMouseDown={() => closePalette()}
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm motion-safe:animate-[cp-fade_150ms_ease-out]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={(e) => {
          if (e.key === "Escape" && e.target !== inputRef.current) {
            e.preventDefault();
            closePalette();
          }
        }}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-panel/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8),0_0_0_1px_rgba(124,156,255,.06)] backdrop-blur-2xl motion-safe:animate-[cp-in_180ms_cubic-bezier(.2,.9,.3,1.1)]"
      >
        {/* glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-40 w-2/3 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
        />
        <h2 id={titleId} className="sr-only">
          Command palette
        </h2>

        {/* search */}
        <div className="relative flex items-center gap-3 border-b border-line px-4">
          <Icon name="search" className="h-[18px] w-[18px] shrink-0 text-mute" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            aria-label="Search pages, posts, products and actions"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="Search or jump to…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-white placeholder:text-mute/70 focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded-md border border-line bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-mute sm:inline-block">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => closePalette()}
            className="shrink-0 rounded-md border border-line bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-mute transition hover:text-white sm:hidden"
          >
            esc
          </button>
        </div>

        {/* results */}
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Results"
          className="relative max-h-[min(60vh,420px)] overflow-y-auto overscroll-contain p-2 [scrollbar-width:thin]"
        >
          {flat.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="font-serif text-2xl italic text-white/90">Nothing found</p>
              <p className="mt-1 text-sm text-mute">
                No results for <span className="text-white">&ldquo;{query}&rdquo;</span>. Try &ldquo;blog&rdquo;, &ldquo;email&rdquo; or a product name.
              </p>
            </div>
          ) : (
            orderedGroups.map(({ group, matches }) => {
              const headerId = `cp-grp-${uid}-${group.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <div key={group} role="group" aria-labelledby={headerId} className="mb-1 last:mb-0">
                  <div
                    id={headerId}
                    role="presentation"
                    className="px-3 pb-1.5 pt-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-mute/80"
                  >
                    {group}
                  </div>
                  {matches.map(({ item, marks }) => {
                    const idx = indexById.get(item.id) ?? -1;
                    const selected = idx === activeIndex;
                    return (
                      <div
                        key={item.id}
                        id={optionId(item.id)}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => {
                          if (!selected) setActive(idx);
                        }}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => void runItem(item)}
                        className={`group relative flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          selected ? "bg-brand/[0.12] text-white" : "text-white/80"
                        }`}
                      >
                        {selected && (
                          <span aria-hidden="true" className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-brand" />
                        )}
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-colors ${
                            selected ? "border-brand/40 bg-brand/15 text-brand" : "border-line bg-white/[0.03] text-mute"
                          } ${item.group === "Products" ? "overflow-hidden p-0.5" : ""}`}
                        >
                          {item.icon}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          <Highlight text={item.label} marks={marks} />
                        </span>
                        {item.hint && (
                          <span className="hidden max-w-[40%] shrink-0 truncate font-mono text-[11px] text-mute sm:block">
                            {item.hint}
                          </span>
                        )}
                        <span
                          aria-hidden="true"
                          className={`shrink-0 font-mono text-xs text-brand transition-opacity ${selected ? "opacity-100" : "opacity-0"}`}
                        >
                          ↵
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* footer */}
        <div className="flex items-center justify-between gap-3 border-t border-line bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] text-mute">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-line bg-white/5 px-1">↑</kbd>
              <kbd className="rounded border border-line bg-white/5 px-1">↓</kbd>
              <span className="ml-0.5">navigate</span>
            </span>
            <span className="text-line">·</span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-line bg-white/5 px-1">↵</kbd>
              <span className="ml-0.5">open</span>
            </span>
            <span className="hidden text-line sm:inline">·</span>
            <span className="hidden items-center gap-1 sm:flex">
              <kbd className="rounded border border-line bg-white/5 px-1">esc</kbd>
              <span className="ml-0.5">close</span>
            </span>
          </div>
          <span className="truncate">
            {flat.length} result{flat.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>
      {toastNode}
    </div>
  );

  return createPortal(dialog, document.body);
}
