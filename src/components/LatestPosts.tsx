import Link from "next/link";
import { sortedPosts } from "@/data/posts";
import PostCard from "./PostCard";

// Home-page teaser for the newest blog posts.
export default function LatestPosts({ limit = 3 }: { limit?: number }) {
  const list = sortedPosts.slice(0, limit);
  if (list.length === 0) return null;

  return (
    <div>
      <div className={`grid gap-5 ${list.length === 1 ? "lg:grid-cols-[1.2fr_1fr]" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {list.map((p) => (
          <PostCard key={p.slug} p={p} />
        ))}
        {list.length === 1 && (
          <Link
            href="/blog/"
            className="group flex flex-col justify-between rounded-3xl border border-dashed border-line p-8 transition hover:border-white/25 hover:bg-white/[0.02]"
          >
            <p className="font-serif text-3xl italic leading-snug text-white/85">
              Case studies, system design notes and lessons from building software for finance.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm text-mute transition group-hover:text-white">
              Visit the blog <span className="transition group-hover:translate-x-1">→</span>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
