"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Magnetic from "@/components/fx/Magnetic";
import { useReducedMotion } from "@/components/fx/useMedia";
import { profile } from "@/data/profile";
import { asset } from "@/lib/base";
import { createSimulation } from "./simulation";
import { stops } from "./stops";
import styles from "./OfficeTour.module.css";

const STEP_MS = 8500;

function Daylight({ hour }: { hour: number }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
      {hour >= 19 ? (
        <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
      ) : hour < 9 || hour >= 17 ? (
        <path d="M2 17h20M5 21h14M7 17a5 5 0 0 1 10 0M12 3v5M3 8l2.5 2.5M21 8l-2.5 2.5" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </>
      )}
    </svg>
  );
}

export default function OfficeTour() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"tour" | "paused" | "visit" | null>(null);
  const [visible, setVisible] = useState(true);
  const hero = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const timeline = useRef<HTMLOListElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const background = useRef<HTMLImageElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const stepTime = useRef(0);
  const simulation = useRef<ReturnType<typeof createSimulation> | null>(null);
  const playing = mode === "tour" || (mode === null && !reduced);
  const active = stops[index];
  const hour = Number(active.time.slice(0, 2));
  const phase = hour < 9 ? "dawn" : hour < 17 ? "day" : hour < 19 ? "sunset" : "night";

  function select(next: number) {
    stepTime.current = 0;
    setIndex((next + stops.length) % stops.length);
    setMode("visit");
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(hero.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || !reduced) return;
    const timeout = setTimeout(() => {
      stepTime.current = 0;
      setIndex((index + 1) % stops.length);
    }, STEP_MS);
    return () => clearTimeout(timeout);
  }, [index, playing, visible, reduced]);

  useEffect(() => {
    if (!visible) return;
    const image = background.current!;
    simulation.current ??= createSimulation(canvas.current!, image);
    const frame = simulation.current;
    let request = 0;
    let last = 0;
    let visitTime = 0;
    function draw(now: number) {
      if (!last || now - last >= 1000 / 32) {
        const delta = last ? Math.min(.1, (now - last) / 1000) : 0;
        if (playing && !reduced) {
          stepTime.current += delta * 1000;
          if (progress.current) progress.current.style.transform = "scaleX(" + stepTime.current / STEP_MS + ")";
        } else {
          visitTime += delta * 1000;
        }
        last = now;
        frame(index, delta, reduced);
      }
      if (stepTime.current >= STEP_MS) {
        stepTime.current = 0;
        setIndex((index + 1) % stops.length);
        return;
      }
      if (!reduced && (playing || (mode === "visit" && visitTime < STEP_MS))) {
        request = requestAnimationFrame(draw);
      }
    }
    function start() {
      request = requestAnimationFrame(draw);
    }
    if (image.complete) start();
    else image.addEventListener("load", start);
    return () => {
      image.removeEventListener("load", start);
      cancelAnimationFrame(request);
    };
  }, [visible, playing, index, reduced, mode]);

  // Scroll only the horizontal tracks, never the page itself.
  useEffect(() => {
    const map = scene.current!;
    const rail = timeline.current!;
    function center(behavior: ScrollBehavior) {
      const item = rail.children[index] as HTMLElement;
      rail.scrollTo({ left: item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2, behavior });
      map.scrollTo({ left: (active.x / 1536) * map.scrollWidth - map.clientWidth / 2, behavior });
    }
    center(reduced ? "instant" : "smooth");
    const resize = () => center("instant");
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [index, active, reduced]);

  return (
    <section ref={hero} aria-label="A day in my office" className={styles.hero} data-phase={phase} data-playing={playing && visible}>
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" />
            </svg>
            {profile.location}
          </p>
          <h1 className="mt-3 font-semibold leading-none tracking-[-0.065em] text-white">{profile.name}<span className="text-brand">.</span></h1>
          <p className="mt-2 tracking-tight text-slate-300">{profile.role}</p>
          <div className="mt-6 flex gap-3 text-sm font-medium">
            <Magnetic>
              <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-ink transition hover:bg-brand">
                View work <span aria-hidden>↗</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="inline-block rounded-full border border-white/15 px-5 py-3 transition hover:bg-white/10">Get in touch</a>
            </Magnetic>
          </div>
        </header>

        <div ref={scene} className={styles.scene} onTouchMove={() => { if (playing) setMode("visit"); }}>
          <div className={styles.model}>
            <Image ref={background} src={asset("/office.webp")} alt="Cutaway of my office with a coffee bar, meeting room, workstations and library" width={1536} height={1024} preload draggable={false} />
            <div className={styles.window} aria-hidden />
            <div className={styles.lights} aria-hidden />
            <canvas ref={canvas} width={1536} height={1024} className="pointer-events-none absolute inset-0 w-full" aria-hidden />
            {stops.map(({ room, time, x, y }, i) => (
              <button
                key={time}
                type="button"
                aria-label={time + " " + room}
                aria-pressed={i === index}
                className={styles.beacon}
                style={{ left: (x / 1536) * 100 + "%", top: (y / 1024) * 100 + "%" }}
                onClick={() => select(i)}
              >
                <span aria-hidden>{room}</span>
              </button>
            ))}
          </div>
        </div>

        <article className={styles.story} aria-live={playing ? "off" : "polite"} aria-atomic="true" onFocus={() => setMode("paused")}>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--light)]">
            <Daylight hour={hour} />
            <time>{active.time}</time>
            <span className="mx-1 h-px w-5 bg-current opacity-50" />
            {active.room}
          </div>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-white">{active.title}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{active.body}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {active.tech.map((tech) => <span className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300" key={tech}>{tech}</span>)}
          </div>
          <Link href={active.link.href} className="mt-4 inline-flex items-center gap-2 text-sm text-brand hover:text-white">
            {active.link.label} <span aria-hidden>→</span>
          </Link>
        </article>

        <div className={styles.controls}>
          <div className="flex items-center gap-3">
            <button type="button" className={styles.control} onClick={() => setMode(playing ? "paused" : "tour")} aria-label={playing ? "Pause office tour" : "Play office tour"}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                <path d={playing ? "M3 2h3.5v12H3zM9.5 2H13v12H9.5z" : "M4 1.5v13L15 8z"} />
              </svg>
            </button>
            <h2 className="font-serif text-2xl italic sm:text-3xl">A day in my office</h2>
            <p className="hidden border-l border-white/15 pl-4 text-sm text-mute sm:block">Pick a spot to walk there.</p>
            <span className="ml-auto font-mono text-xs text-mute"><b className="font-normal text-white">{String(index + 1).padStart(2, "0")}</b> / {stops.length}</span>
            {[-1, 1].map((dir) => (
              <button type="button" key={dir} aria-label={dir === 1 ? "Next stop" : "Previous stop"} className={styles.control} onClick={() => select(index + dir)}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden className={dir === 1 ? "" : "rotate-180"}>
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </button>
            ))}
          </div>
          <ol ref={timeline} className={styles.timeline} aria-label="Office tour stops">
            {stops.map(({ time, room }, i) => (
              <li key={time}>
                <button type="button" aria-current={index === i ? "step" : undefined} onClick={() => select(i)}>
                  {index === i && playing && visible && <span ref={progress} className={styles.progress} />}
                  <time className="block font-mono text-[13px]">{time}</time>
                  <span className="mt-1 block text-xs">{room}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
