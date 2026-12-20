import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/base";
import { formatDate, readingTime, type Post } from "@/data/posts";

export default function PostCard({ p }: { p: Post }) {
  return (
    <Link
      href={`/blog/${p.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-2 transition duration-500 hover:-translate-y-1 hover:border-white/20"
    >
      <div className={`relative overflow-hidden rounded-2xl ${p.cover ? "aspect-[16/9] bg-panel" : `h-32 bg-gradient-to-br ${p.accent}`}`}>
        {p.cover ? (
          <Image
            src={asset(p.cover)}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.45),transparent_55%)]" />
        )}
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {p.tags.slice(0, 2).map((t) => (
            <span key={t} className="rounded-full bg-black/50 px-3 py-1 text-xs text-white backdrop-blur">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-xs text-mute">
          {formatDate(p.date)} · {readingTime(p)}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-mute">{p.excerpt}</p>
        <span className="mt-auto pt-5 text-sm text-white/60 transition group-hover:translate-x-1 group-hover:text-white">
          Read article →
        </span>
      </div>
    </Link>
  );
}
