"use client";

import TechIcon from "@/components/TechIcon";
import { layers, nodes, type NodeId, type Tone } from "./bankingCaseStudy";

const toneClass: Record<Tone, string> = {
  ok: "border-brand/70 bg-brand/15 text-white shadow-[0_0_22px_-6px_rgba(124,156,255,0.8)]",
  warn: "border-amber-300/70 bg-amber-300/10 text-amber-50 shadow-[0_0_22px_-6px_rgba(252,211,77,0.8)]",
  error: "border-rose-400/70 bg-rose-400/10 text-rose-50 shadow-[0_0_22px_-6px_rgba(251,113,133,0.8)]",
};

export const toneDot: Record<Tone, string> = {
  ok: "bg-brand",
  warn: "bg-amber-300",
  error: "bg-rose-400",
};

type Props = {
  highlight: Partial<Record<NodeId, Tone>>;
  selected?: NodeId;
  onSelect?: (id: NodeId) => void;
};

export default function ArchDiagram({ highlight, selected, onSelect }: Props) {
  const anyLit = Object.keys(highlight).length > 0;

  return (
    <div className="space-y-1">
      {layers.map((layer, li) => (
        <div key={layer.id}>
          <div className="rounded-xl border border-line bg-ink/60 p-3">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{layer.name}</p>
            <div className="flex flex-wrap gap-1.5">
              {nodes
                .filter((n) => n.layer === layer.id)
                .map((n) => {
                  const tone = highlight[n.id];
                  const isSelected = selected === n.id;
                  const base =
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition duration-300";
                  const look = tone
                    ? toneClass[tone]
                    : `border-line bg-white/[0.03] text-white/80 ${anyLit ? "opacity-35" : ""}`;
                  const interactive = onSelect ? "cursor-pointer hover:border-white/40 hover:opacity-100" : "cursor-default";
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={onSelect ? () => onSelect(n.id) : undefined}
                      tabIndex={onSelect ? 0 : -1}
                      aria-pressed={onSelect ? isSelected : undefined}
                      className={`${base} ${look} ${interactive} ${isSelected ? "ring-2 ring-white/90 ring-offset-2 ring-offset-ink" : ""}`}
                    >
                      <TechIcon name={n.icon} size={14} />
                      {n.label}
                    </button>
                  );
                })}
            </div>
          </div>
          {li < layers.length - 1 && (
            <div aria-hidden className="flex justify-center text-[10px] leading-4 text-white/25">
              ↓
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
