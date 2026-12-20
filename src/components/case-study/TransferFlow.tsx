"use client";

import { useEffect, useState } from "react";
import ArchDiagram, { toneDot } from "./ArchDiagram";
import { scenarios } from "./bankingCaseStudy";

const STEP_MS = 2600;

const outcomeClass = {
  ok: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  warn: "border-amber-300/30 bg-amber-300/10 text-amber-100",
  error: "border-rose-400/30 bg-rose-400/10 text-rose-100",
};

export default function TransferFlow() {
  const [si, setSi] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenario = scenarios[si];
  const last = scenario.steps.length - 1;
  const current = scenario.steps[step];
  const done = step === last;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      const next = Math.min(step + 1, last);
      setStep(next);
      if (next >= last) setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, last]);

  const pickScenario = (i: number) => {
    setSi(i);
    setStep(0);
    setPlaying(false);
  };
  const go = (i: number) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(last, i)));
  };
  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (done) setStep(0);
    setPlaying(true);
  };

  const btn = "rounded-full border border-line px-3.5 py-1.5 text-sm transition hover:border-white/30 hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div className="rounded-2xl border border-line bg-panel p-3 sm:p-4">
      {/* scenario picker */}
      <div role="tablist" aria-label="Scenario" className="flex flex-wrap gap-2">
        {scenarios.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={si === i}
            onClick={() => pickScenario(i)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              si === i ? "border-white bg-white text-ink" : "border-line text-mute hover:border-white/30 hover:text-white"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <p className="mt-3 px-1 text-sm text-mute">{scenario.intro}</p>

      <div className="mt-4 grid gap-4 @2xl:grid-cols-[1.5fr_1fr]">
        <ArchDiagram highlight={current.nodes} />

        <div className="flex flex-col rounded-xl border border-line bg-ink/60 p-5">
          {/* controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={togglePlay} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink transition hover:bg-brand">
              {playing ? "❚❚ Pause" : done ? "↻ Replay" : "▶ Play"}
            </button>
            <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className={btn} aria-label="Previous step">
              ←
            </button>
            <button type="button" onClick={() => go(step + 1)} disabled={done} className={btn} aria-label="Next step">
              →
            </button>
            <span className="ml-auto font-mono text-xs text-mute">
              {step + 1} / {scenario.steps.length}
            </span>
          </div>

          {/* progress */}
          <div className="mt-4 flex gap-1">
            {scenario.steps.map((_, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-brand" : "bg-white/10"}`} />
            ))}
          </div>

          {/* steps */}
          <ol className="mt-4 space-y-1.5" aria-live="polite">
            {scenario.steps.map((s, i) => {
              const tones = Object.values(s.nodes);
              const tone = tones.includes("error") ? "error" : tones.includes("warn") ? "warn" : "ok";
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === step ? "step" : undefined}
                    className={`flex w-full items-start gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition ${
                      i === step ? "bg-white/[0.06] text-white" : i < step ? "text-white/55 hover:text-white/80" : "text-white/35 hover:text-white/70"
                    }`}
                  >
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${i <= step ? toneDot[tone] : "bg-white/15"}`} />
                    <span>{s.text}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          {done && (
            <p className={`mt-4 rounded-lg border px-3.5 py-2.5 text-sm ${outcomeClass[scenario.outcomeTone]}`}>
              <b className="font-semibold">Outcome:</b> {scenario.outcome}
            </p>
          )}

          <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-[11px] text-mute">
            <span className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${toneDot.ok}`} />Working</span>
            <span className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${toneDot.warn}`} />Degraded / guarded</span>
            <span className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${toneDot.error}`} />Failing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
