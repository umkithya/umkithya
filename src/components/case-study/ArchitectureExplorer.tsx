"use client";

import { useState } from "react";
import { TechChip } from "@/components/TechIcon";
import ArchDiagram from "./ArchDiagram";
import { challengeAnchor, layers, neighbours, nodes, type NodeId, type Tone } from "./bankingCaseStudy";

const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<NodeId, (typeof nodes)[number]>;

export default function ArchitectureExplorer() {
  const [selected, setSelected] = useState<NodeId>("gateway");
  const node = byId[selected];
  const near = neighbours(selected);

  const highlight: Partial<Record<NodeId, Tone>> = { [selected]: "ok" };
  near.forEach((id) => (highlight[id] = "ok"));

  return (
    <div className="grid gap-4 rounded-2xl border border-line bg-panel p-3 sm:p-4 @2xl:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="mb-3 px-1 text-xs text-mute">Click any component to see its role and what it connects to.</p>
        <ArchDiagram highlight={highlight} selected={selected} onSelect={setSelected} />
      </div>

      <aside aria-live="polite" className="rounded-xl border border-line bg-ink/60 p-5 @2xl:self-start">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
          {layers.find((l) => l.id === node.layer)?.name}
        </p>
        <h4 className="mt-2 text-xl font-semibold tracking-tight">{node.label}</h4>
        <p className="mt-3 text-sm leading-relaxed text-white/75">{node.role}</p>

        {node.tech.length > 0 && (
          <>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Built with</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {node.tech.map((t) => (
                <TechChip key={t} name={t} variant="solid" />
              ))}
            </div>
          </>
        )}

        {node.solves && (
          <>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Solves</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {node.solves.map((s) => (
                <a
                  key={s}
                  href={`#${challengeAnchor(s)}`}
                  className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-300 transition hover:bg-emerald-400/20"
                >
                  {s} ↓
                </a>
              ))}
            </div>
          </>
        )}

        {near.length > 0 && (
          <>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Talks to</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {near.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelected(id)}
                  className="rounded-full border border-line px-2.5 py-1 text-xs text-white/80 transition hover:border-white/30 hover:text-white"
                >
                  {byId[id].label}
                </button>
              ))}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
