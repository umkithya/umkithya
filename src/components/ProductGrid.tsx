"use client";

import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

const filters = ["All", "Free", "Paid"] as const;
type Filter = (typeof filters)[number];

export default function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  const list = products.filter((p) =>
    filter === "All" ? true : filter === "Free" ? p.price === 0 : p.price > 0
  );
  const count = (f: Filter) =>
    f === "All" ? products.length : products.filter((p) => (f === "Free" ? p.price === 0 : p.price > 0)).length;

  return (
    <div>
      <div role="tablist" aria-label="Filter products" className="mb-8 inline-flex rounded-full border border-line bg-panel p-1">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm transition ${
              filter === f ? "bg-white text-ink" : "text-mute hover:text-white"
            }`}
          >
            {f} <span className="ml-1 font-mono text-xs opacity-60">{count(f)}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
