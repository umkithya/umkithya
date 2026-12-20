import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import PostCard from "@/components/PostCard";
import { TechChip } from "@/components/TechIcon";
import { asset } from "@/lib/base";
import ArchitectureDiagram from "@/components/case-study/ArchitectureDiagram";
import ArchitectureExplorer from "@/components/case-study/ArchitectureExplorer";
import TransferFlow from "@/components/case-study/TransferFlow";
import { challengeAnchor } from "@/components/case-study/bankingCaseStudy";

const interactive = {
  "architecture-diagram": ArchitectureDiagram,
  "architecture-explorer": ArchitectureExplorer,
  "transfer-flow": TransferFlow,
};
import { posts, sortedPosts, formatDate, readingTime, type Block } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} — Um Kithya`,
    description: p.excerpt,
    openGraph: { title: p.title, description: p.excerpt, ...(p.cover && { images: [asset(p.cover)] }) },
  };
}

// Turns **bold** markers into <strong>.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-white">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "h2":
      return <h2 className="mt-14 text-2xl font-semibold tracking-tight sm:text-3xl">{b.text}</h2>;
    case "h3":
      return <h3 className="mt-8 text-lg font-semibold tracking-tight">{b.text}</h3>;
    case "p":
      return (
        <p className="mt-5 leading-relaxed text-white/80">
          <Rich text={b.text} />
        </p>
      );
    case "list":
      return (
        <ul className="mt-5 space-y-2 text-white/80">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3">
              <span className="text-brand">—</span>
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-6 space-y-3">
          {b.items.map((it, i) => (
            <li key={it} className="flex items-start gap-4 rounded-2xl border border-line bg-panel p-4 text-white/80">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 font-mono text-xs text-brand">
                {i + 1}
              </span>
              <span className="pt-0.5">
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "code":
      return (
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-panel">
          <div className="border-b border-line px-4 py-2 font-mono text-xs text-mute">{b.lang}</div>
          <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-white/90">
            <code>{b.code}</code>
          </pre>
        </div>
      );
    case "quote":
      return (
        <blockquote className="mt-8 border-l-2 border-brand pl-5 font-serif text-2xl italic leading-snug text-white/90">
          {b.text}
        </blockquote>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-panel font-mono text-xs uppercase tracking-widest text-mute">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="px-4 py-3 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r.join("|")} className="border-t border-line">
                  {r.map((c, i) => (
                    <td key={i} className={`px-4 py-3 ${i === 0 ? "whitespace-nowrap font-medium text-white" : "text-white/75"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "challenge":
      return (
        <div id={challengeAnchor(b.title)} className="mt-5 scroll-mt-28 rounded-2xl border border-line bg-panel p-6">
          <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-rose-300/80">Challenge</p>
              <p className="mt-1.5 leading-relaxed text-white/75">
                <Rich text={b.challenge} />
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-300/80">Solution</p>
              <p className="mt-1.5 leading-relaxed text-white/75">
                <Rich text={b.solution} />
              </p>
            </div>
          </div>
        </div>
      );
    case "image":
      return (
        <figure className="mt-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-panel">
            <Image src={asset(b.src)} alt={b.alt} width={1600} height={1000} className="h-auto w-full" />
          </div>
          {b.caption && <figcaption className="mt-3 text-center text-sm text-mute">{b.caption}</figcaption>}
        </figure>
      );
    case "layers":
      return (
        <figure className="mt-6">
          <div className="space-y-1.5 rounded-2xl border border-line bg-panel p-3 sm:p-4">
            {b.layers.map((l, i) => (
              <div key={l.name}>
                <div className="flex flex-col gap-2 rounded-xl border border-line bg-ink/60 p-3 sm:flex-row sm:items-center">
                  <span className="w-32 shrink-0 font-mono text-xs uppercase tracking-widest text-brand">{l.name}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {l.items.map((it) => (
                      <TechChip key={it} name={it} variant="solid" />
                    ))}
                  </div>
                </div>
                {i < b.layers.length - 1 && (
                  <div aria-hidden className="flex justify-center py-0.5 text-xs text-white/25">
                    ↓
                  </div>
                )}
              </div>
            ))}
          </div>
          {b.caption && <figcaption className="mt-3 text-center text-sm text-mute">{b.caption}</figcaption>}
        </figure>
      );
    case "interactive": {
      const Widget = interactive[b.id];
      return (
        <figure className="@container mt-6 xl:-mx-24">
          <Widget />
          {b.caption && <figcaption className="mt-3 text-center text-sm text-mute">{b.caption}</figcaption>}
        </figure>
      );
    }
    case "meta":
      return (
        <dl className="mt-14 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
          {b.items.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-xs uppercase tracking-widest text-mute">{m.label}</dt>
              <dd className="mt-1.5 text-white/85">{m.value}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  const others = sortedPosts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <Link href="/blog" className="text-sm text-mute transition hover:text-white">
          ← All posts
        </Link>

        <article className="mx-auto mt-8 max-w-3xl">
          {p.cover ? (
            <div className="rise overflow-hidden rounded-3xl border border-line bg-panel">
              <Image
                src={asset(p.cover)}
                alt={p.title}
                width={1672}
                height={941}
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full"
              />
            </div>
          ) : (
            <div className={`rise relative h-48 overflow-hidden rounded-3xl bg-gradient-to-br sm:h-64 ${p.accent}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.45),transparent_55%)]" />
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mute">
                {t}
              </span>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs text-mute">
            {formatDate(p.date)} · {readingTime(p)}
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-5 font-serif text-2xl italic leading-snug text-mute">{p.excerpt}</p>

          <div className="mt-10 border-t border-line pt-4">
            {p.body.map((b, i) => (
              <BlockView key={i} b={b} />
            ))}
          </div>
        </article>

        {others.length > 0 && (
          <section className="mt-28">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight">More posts</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <PostCard key={o.slug} p={o} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
