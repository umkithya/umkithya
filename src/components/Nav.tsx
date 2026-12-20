"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { profile } from "@/data/profile";

// The navbar and scroll spy share the same home-page destinations.
const SECTIONS = [
  { id: "products", key: "products", label: "Products" },
  { id: "work", key: "work", label: "Work" },
  { id: "about", key: "about", label: "About" },
  { id: "writing", key: "blog", label: "Blog" },
  { id: "contact", key: "contact", label: "Contact" },
] as const;

type NavKey = (typeof SECTIONS)[number]["key"];

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const noopSubscribe = () => () => {};
const getIsMac = () => /mac|iphone|ipad|ipod/i.test(navigator.userAgent);

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function openCommandPalette() {
  window.dispatchEvent(new Event("open-command-palette"));
}

function SearchGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className={className} aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function ArrowGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Nav() {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/" || pathname === "";
  const isMac = useSyncExternalStore(noopSubscribe, getIsMac, () => true);
  const menuId = useId();
  const links = SECTIONS.map((section) => ({
    ...section,
    href: section.key === "blog" && !isHome ? "/blog/" : `/#${section.id}`,
  }));

  const [section, setSection] = useState<NavKey | null>(null);
  // undefined follows the scroll spy, null means we're navigating back to the hero.
  const [destination, setDestination] = useState<NavKey | null | undefined>();
  const [scrolled, setScrolled] = useState(false);
  const [atBottom, setAtBottom] = useState(false);
  // The menu is "open" only for the path it was opened on, so any route change closes it
  // without needing a setState inside an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Contact may never reach the spy band on a tall screen.
  const visibleSection = atBottom && scrolled ? "contact" : section;
  const active: NavKey | null = isHome
    ? destination === undefined ? visibleSection : destination
    : pathname.startsWith("/blog")
      ? "blog"
      : null;

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpenFor(null);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Keep the pill on the chosen link while the page passes unrelated sections.
  // Release after the last scroll event, including jumps that don't scroll at all.
  const settleTimer = useRef<number | undefined>(undefined);
  const resumeSpy = useCallback(() => {
    if (settleTimer.current === undefined) return;
    window.clearTimeout(settleTimer.current);
    settleTimer.current = undefined;
    setDestination(undefined);
  }, []);

  const settleNavigation = useCallback(() => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(resumeSpy, 150);
  }, [resumeSpy]);

  const followHash = useCallback((hash: string) => {
    const match = SECTIONS.find(({ id }) => hash === `#${id}`);
    if (hash && !match) return;
    setDestination(match?.key ?? null);
    settleNavigation();
  }, [settleNavigation]);

  // Scroll progress (written straight to the DOM) + scrolled state.
  useEffect(() => {
    let frame = 0;
    let lastHash = "";
    const update = () => {
      frame = 0;
      // Also catch initial deep links, Back/Forward and other in-page links.
      if (isHome && window.location.hash !== lastHash) {
        lastHash = window.location.hash;
        followHash(lastHash);
      } else if (settleTimer.current !== undefined) {
        settleNavigation();
      }
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 20);
      setAtBottom(max > 0 && window.scrollY >= max - 4);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", resumeSpy, { passive: true });
    window.addEventListener("touchmove", resumeSpy, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", resumeSpy);
      window.removeEventListener("touchmove", resumeSpy);
      window.clearTimeout(settleTimer.current);
    };
  }, [pathname, isHome, followHash, settleNavigation, resumeSpy]);

  // Scroll-spy on the home page: whichever section crosses a thin band near the top third.
  useEffect(() => {
    if (!isHome) return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setSection(SECTIONS.find((s) => visible.has(s.id))?.key ?? null);
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  // Sliding active indicator (desktop). Mutates the DOM directly, no state.
  useIsoLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;
    const place = () => {
      const target = active ? list.querySelector<HTMLElement>(`[data-nav="${active}"]`) : null;
      if (!target) {
        indicator.style.opacity = "0";
        return;
      }
      const listBox = list.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      // When the pill first appears, snap it into place instead of sliding in from the left.
      const appearing = indicator.style.opacity !== "1";
      if (appearing) indicator.style.transition = "none";
      indicator.style.width = `${box.width}px`;
      indicator.style.transform = `translateX(${box.left - listBox.left}px)`;
      if (appearing) {
        void indicator.offsetWidth; // flush styles before re-enabling transitions
        indicator.style.transition = "";
      }
      indicator.style.opacity = "1";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  // Mobile menu side effects: Esc, body scroll lock, focus into menu.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) closeMenu();
    };
    const mq = window.matchMedia("(min-width: 640px)");
    const onMq = () => mq.matches && closeMenu();

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mq.removeEventListener("change", onMq);
    };
  }, [open, closeMenu]);

  // Smooth in-page scrolling for hash links when already on the home page.
  const onNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const wasOpen = open;
    closeMenu();
    if (!isHome || !href.startsWith("/#")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const id = href.slice(2);
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const go = () => {
      followHash(`#${id}`);
      el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
      if (window.location.hash !== `#${id}`) window.history.pushState(window.history.state, "", `#${id}`);
    };
    // Wait for the body scroll-lock to be released before scrolling.
    if (wasOpen) requestAnimationFrame(() => requestAnimationFrame(go));
    else go();
  };

  const onLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (!isHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    followHash("");
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    if (window.location.hash) window.history.pushState(window.history.state, "", window.location.pathname);
  };

  const kbd = isMac ? "⌘K" : "Ctrl K";

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4">
      <nav
        aria-label="Primary"
        className={`relative flex w-full items-center justify-between gap-2 overflow-hidden rounded-full border py-2 pl-5 pr-2 backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none ${
          scrolled || open
            ? "max-w-[46rem] border-white/10 bg-ink/85 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8),0_0_0_1px_rgba(124,156,255,0.06)]"
            : "max-w-3xl border-line bg-ink/60 shadow-none"
        }`}
      >
        <Link href="/" onClick={onLogoClick} className="font-serif text-xl tracking-tight">
          Kithya<span className="text-brand">.</span>
        </Link>

        <ul ref={listRef} className="relative hidden items-center gap-1 text-sm text-mute sm:flex">
          <span
            ref={indicatorRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 h-full rounded-full border border-white/10 bg-gradient-to-b from-white/[0.12] to-brand/[0.08] opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none"
          />
          {links.map((l) => {
            const isActive = active === l.key;
            return (
              <li key={l.key} className="relative">
                <Link
                  href={l.href}
                  data-nav={l.key}
                  aria-current={isActive ? (isHome ? "location" : "page") : undefined}
                  onClick={(e) => onNavClick(e, l.href)}
                  className={`relative block rounded-full px-3 py-1.5 transition-colors duration-200 motion-reduce:transition-none ${
                    isActive ? "text-white" : "hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2.5 pr-1.5 text-mute transition-colors hover:border-white/15 hover:text-white motion-reduce:transition-none sm:flex"
          >
            <SearchGlyph className="h-3.5 w-3.5" />
            <kbd className="whitespace-nowrap rounded-md border border-line bg-ink/60 px-1.5 py-0.5 font-mono text-[10px] leading-none tracking-wide">
              {kbd}
            </kbd>
          </button>
          <Link
            href="/#contact"
            onClick={(e) => onNavClick(e, "/#contact")}
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-brand motion-reduce:transition-none sm:inline-block"
          >
            Hire me
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpenFor(open ? null : pathname)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid h-9 w-9 place-items-center rounded-full border border-line bg-white/[0.04] text-white transition-colors hover:bg-white/10 motion-reduce:transition-none sm:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 rounded-full bg-current transition-all duration-200 motion-reduce:transition-none ${
                  open ? "scale-x-0 opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[calc(100%-1.5px)]"
                }`}
              />
            </span>
          </button>
        </div>

        {/* scroll progress */}
        <span aria-hidden className="pointer-events-none absolute inset-x-5 bottom-0 h-[2px] overflow-hidden rounded-full bg-brand/20">
          <span
            ref={progressRef}
            className="block h-full w-full origin-left bg-gradient-to-r from-brand via-sky-300 to-emerald-300"
            style={{ transform: "scaleX(0)" }}
          />
        </span>
      </nav>

      {/* mobile menu */}
      <nav
        id={menuId}
        ref={menuRef}
        aria-label="Mobile"
        hidden={!open}
        className="mt-2 w-full max-w-[46rem] origin-top rounded-3xl border border-white/10 bg-ink/90 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl motion-safe:animate-[nav-menu-in_220ms_ease-out] sm:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l, i) => {
            const isActive = active === l.key;
            return (
              <li key={l.key}>
                <Link
                  href={l.href}
                  aria-current={isActive ? (isHome ? "location" : "page") : undefined}
                  onClick={(e) => onNavClick(e, l.href)}
                  className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 text-2xl tracking-tight transition-colors motion-reduce:transition-none ${
                    isActive ? "bg-white/[0.07] text-white" : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-mute">0{i + 1}</span>
                    <span className={isActive ? "font-serif italic" : ""}>{l.label}</span>
                  </span>
                  <ArrowGlyph
                    className={`h-4 w-4 transition-transform motion-reduce:transition-none ${
                      isActive ? "text-brand" : "text-mute group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              openCommandPalette();
            }}
            className="flex items-center justify-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-3 text-sm text-mute transition-colors hover:text-white motion-reduce:transition-none"
          >
            <SearchGlyph className="h-4 w-4" />
            Search
            <kbd className="whitespace-nowrap rounded-md border border-line bg-ink/60 px-1.5 py-0.5 font-mono text-[10px] leading-none [@media(pointer:coarse)]:hidden">{kbd}</kbd>
          </button>
          <Link
            href="/#contact"
            onClick={(e) => onNavClick(e, "/#contact")}
            className="flex items-center justify-center rounded-full bg-white px-4 py-3 text-sm font-medium text-ink transition hover:bg-brand motion-reduce:transition-none"
          >
            Hire me
          </Link>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-2 pb-1 pt-1 text-sm text-mute">
          {profile.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => closeMenu()}
              className="inline-flex items-center gap-1 transition-colors hover:text-white motion-reduce:transition-none"
            >
              {s.label}
              <ArrowGlyph className="h-3 w-3" />
            </a>
          ))}
        </div>
      </nav>

      <style>{`@keyframes nav-menu-in{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}`}</style>
    </header>
  );
}
