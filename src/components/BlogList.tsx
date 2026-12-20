"use client";

import { useState } from "react";
import { sortedPosts } from "@/data/posts";
import PostCard from "./PostCard";

const tags = ["All", ...Array.from(new Set(sortedPosts.flatMap((p) => p.tags))).sort()];

export default function BlogList() {
  const [tag, setTag] = useState("All");
  const list = tag === "All" ? sortedPosts : sortedPosts.filter((p) => p.tags.includes(tag));

  return (
    <div>
      <div role="tablist" aria-label="Filter posts by topic" className="mb-8 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tag === t}
            onClick={() => setTag(t)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              tag === t ? "border-white bg-white text-ink" : "border-line text-mute hover:border-white/30 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <PostCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
