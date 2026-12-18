import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";
import { TechChip } from "./TechIcon";

export default function ProductCard({ p }: { p: Product }) {
  const free = p.price === 0;
  return (
    <Link
      href={`/products/${p.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-2 transition duration-500 hover:-translate-y-1 hover:border-white/20"
    >
      {/* art */}
      <div className={`relative h-44 overflow-hidden rounded-2xl bg-gradient-to-br ${p.accent}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.45),transparent_55%)]" />
        <div className="absolute -bottom-10 -right-6 font-serif text-[9rem] leading-none text-white/25 transition duration-700 group-hover:-translate-y-3 group-hover:scale-105">
          {p.icon}
        </div>
        <div className="absolute left-4 top-4 flex gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
              free ? "bg-black/30 text-white" : "bg-white text-ink"
            }`}
          >
            {free ? "Free" : "Paid"}
          </span>
          {p.status !== "Live" && (
            <span className="rounded-full bg-black/30 px-3 py-1 text-xs text-white backdrop-blur">{p.status}</span>
          )}
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
          <span className="font-mono text-sm text-white">
            {formatPrice(p)}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-mute">{p.tagline}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
          {p.platforms.map((pl) => (
            <TechChip key={pl} name={pl} />
          ))}
          <span className="ml-auto text-sm text-white/60 transition group-hover:translate-x-1 group-hover:text-white">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
