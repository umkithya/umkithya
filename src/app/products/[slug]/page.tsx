import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ProductCard from "@/components/ProductCard";
import { TechChip } from "@/components/TechIcon";
import { products, formatPrice } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return p ? { title: `${p.name} — Um Kithya`, description: p.tagline } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  const free = p.price === 0;
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <Link href="/#products" className="text-sm text-mute transition hover:text-white">
          ← All products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className={`rise relative h-72 overflow-hidden rounded-3xl bg-gradient-to-br sm:h-96 ${p.accent}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.45),transparent_55%)]" />
              <div className="absolute -bottom-16 -right-8 font-serif text-[16rem] leading-none text-white/25">{p.icon}</div>
              <div className="absolute bottom-8 left-8">
                <p className="font-mono text-xs uppercase tracking-widest text-white/80">{p.status}</p>
                <h1 className="mt-1 text-5xl font-semibold tracking-tight text-white sm:text-6xl">{p.name}</h1>
              </div>
            </div>

            <p className="mt-10 font-serif text-3xl italic leading-snug">{p.tagline}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-mute">{p.description}</p>

            <h2 className="mt-12 font-mono text-xs uppercase tracking-widest text-mute">Features</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-line bg-panel p-4 text-sm">
                  <span className="mt-0.5 text-brand">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* purchase card */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-line bg-panel p-7">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${free ? "bg-emerald-400/15 text-emerald-300" : "bg-brand/15 text-brand"}`}>
                {free ? "Free" : "Premium"}
              </span>
              <p className="mt-5 font-serif text-6xl">{formatPrice(p)}</p>
              {p.priceNote && <p className="mt-1 text-sm text-mute">{p.priceNote}</p>}

              <div className="mt-7 flex flex-col gap-2.5">
                {p.links.map((l, i) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className={`rounded-full px-5 py-3 text-center text-sm font-medium transition ${
                      i === 0 ? "bg-white text-ink hover:bg-brand" : "border border-line hover:bg-white/5"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </div>

              <dl className="mt-8 space-y-4 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="text-mute">Platforms</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {p.platforms.map((x) => (
                      <TechChip key={x} name={x} />
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-mute">Built with</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {p.tech.map((x) => (
                      <TechChip key={x} name={x} variant="solid" />
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        <section className="mt-28">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight">More products</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <ProductCard key={o.slug} p={o} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
