import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ProductGrid from "@/components/ProductGrid";
import LatestPosts from "@/components/LatestPosts";
import TechIcon from "@/components/TechIcon";
import ConstellationCanvas from "@/components/fx/ConstellationCanvas";
import TiltCard from "@/components/fx/TiltCard";
import Magnetic from "@/components/fx/Magnetic";
import ScrambleText from "@/components/fx/ScrambleText";
import CountUp from "@/components/fx/CountUp";
import OfficeTour from "@/components/office/OfficeTour";
import { profile, skills, experience, work } from "@/data/profile";
import { products } from "@/data/products";

const marquee = ["Java", "Spring Boot", "Next.js", "React", "TypeScript", "Docker", "Kubernetes", "PostgreSQL", "Oracle", "Linux", "Flutter", "Swift", "Kotlin", "Firebase"];

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">
      <span className="text-brand">{n}</span>
      <span className="h-px w-8 bg-line" />
      {children}
    </div>
  );
}

export default function Home() {
  const free = products.filter((p) => p.price === 0).length;
  const paid = products.length - free;

  return (
    <>
      <Nav />

      <OfficeTour />

      {/* INTRO */}
      <section id="intro" className="relative overflow-hidden border-t border-line pb-24 pt-24">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <ConstellationCanvas className="opacity-70" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <div className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-mute">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to freelance & collaboration
            </div>

            <h2 className="rise mt-6 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl" style={{ animationDelay: "80ms" }}>
              Hi, I&apos;m {profile.name.split(" ")[1]}.
              <br />
              <span className="font-serif font-normal italic text-white/90">
                I build <ScrambleText words={["secure", "scalable", "reliable"]} className="mr-[0.22em]" />
              </span>{" "}
              <span className="bg-gradient-to-r from-brand via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                software.
              </span>
            </h2>

            <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-mute" style={{ animationDelay: "160ms" }}>
              {profile.role} in {profile.location}. {profile.tagline}
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              <Magnetic>
                <a href="#products" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-brand">
                  Browse products
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="inline-block rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-white/30 hover:bg-white/5">
                  Get in touch
                </a>
              </Magnetic>
            </div>

            <dl className="rise mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6" style={{ animationDelay: "320ms" }}>
              {profile.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-serif text-4xl"><CountUp value={s.value} /></dt>
                  <dd className="mt-1 text-xs leading-snug text-mute">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* portrait */}
          <div className="rise relative mx-auto w-full max-w-sm" style={{ animationDelay: "200ms" }}>
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand/40 via-transparent to-emerald-400/30 blur-2xl" />
            <TiltCard className="rounded-[2rem]">
              <div className="animate-float relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-2.5 shadow-2xl backdrop-blur">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 400px"
                    className="object-cover object-[50%_20%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="font-serif text-2xl leading-none">{profile.name}</p>
                      <p className="mt-1 text-xs text-white/70">Backend · Web · Mobile</p>
                    </div>
                    <span className="rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] backdrop-blur">PNH · KH</span>
                  </div>
                </div>
              </div>
            </TiltCard>
            <div className="absolute -left-6 top-10 hidden rounded-2xl border border-line bg-panel/90 px-4 py-3 text-xs shadow-xl backdrop-blur sm:block">
              <p className="font-mono text-mute">products</p>
              <p className="mt-0.5 text-sm"><b className="text-emerald-300">{free}</b> free · <b className="text-brand">{paid}</b> paid</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-serif text-2xl italic text-white/40">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="flex items-center gap-3">
                <span className="opacity-80">
                  <TechIcon name={m} size={26} />
                </span>
                {m}
              </span>
              <span className="text-brand not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* PRODUCTS */}
      <section id="products" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
        <Reveal>
          <SectionLabel n="01">Products</SectionLabel>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Software I build & ship — <span className="font-serif font-normal italic text-mute">some free, some paid.</span>
            </h2>
            <p className="max-w-xs text-sm text-mute">
              Apps and tools under the Rohas name — free for everyone, or pro for teams and businesses.
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ProductGrid />
        </Reveal>
      </section>

      {/* WORK */}
      <section id="work" className="scroll-mt-24 border-t border-line bg-panel/40 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionLabel n="02">Selected work</SectionLabel>
            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Systems in production, <span className="font-serif font-normal italic text-mute">used every day.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {work.map((w, i) => (
              <Reveal key={w.name} delay={i * 80} className={`h-full ${work.length % 2 === 1 && i === work.length - 1 ? "sm:col-span-2" : ""}`}>
                <div className="group flex h-full items-start gap-5 bg-ink p-8 transition hover:bg-panel">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-white/10 transition group-hover:scale-105">
                    <Image src={w.logo} alt={`${w.name} logo`} fill sizes="56px" className="object-contain p-1.5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-brand">0{i + 1}</span>
                    <h3 className="text-xl font-semibold tracking-tight">{w.name}</h3>
                    <p className="mt-2 text-sm text-mute">{w.desc}</p>
                    {w.links && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {w.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-white/80 transition hover:border-white/30 hover:bg-white/5 hover:text-white"
                          >
                            <TechIcon name={l.label} size={14} />
                            {l.label}
                            <span className="text-white/40">↗</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* experience */}
          <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <h3 className="font-serif text-3xl italic">Experience</h3>
              <p className="mt-3 text-sm text-mute">5+ years across backend, web and mobile — in insurance, finance, super-apps and e-commerce.</p>
            </Reveal>
            <ol className="relative space-y-12 border-l border-line">
              {experience.map((e, i) => (
                <Reveal key={e.company} delay={i * 80}>
                  <li className="relative pl-8">
                    <span className="absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-ink" />
                    <div className="flex items-start gap-4">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-white/10">
                        {e.logo ? (
                          <Image src={e.logo} alt={`${e.company} logo`} fill sizes="56px" className="object-contain p-1.5" />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-[#0b3d6b]">MFI</span>
                        )}
                      </div>
                      <div>
                        <p className="font-mono text-xs text-mute">{e.period}</p>
                        <h4 className="mt-1 text-lg font-semibold">{e.role}</h4>
                        <p className="text-sm text-brand">{e.company}</p>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-sm text-mute">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-2"><span className="text-white/30">—</span>{pt}</li>
                      ))}
                    </ul>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
        <Reveal>
          <SectionLabel n="03">About</SectionLabel>
          <p className="max-w-4xl text-2xl leading-snug tracking-tight sm:text-4xl">
            {profile.about.split("security and stability")[0]}
            <span className="font-serif italic text-brand">security and stability</span>
            {profile.about.split("security and stability")[1]}
          </p>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-4 text-sm">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-mute">Education</p>
              <p className="mt-1.5">{profile.education.degree}</p>
              <p className="text-mute">{profile.education.school} · {profile.education.period}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-mute">Languages</p>
              {profile.languages.map((l) => (
                <p key={l} className="mt-1.5">{l}</p>
              ))}
            </div>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 60}>
              <div className="h-full rounded-2xl border border-line bg-panel p-6 transition hover:border-white/20">
                <p className="font-mono text-xs uppercase tracking-widest text-mute">{s.group}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span key={it} className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1 text-sm">
                      <TechIcon name={it} size={16} />
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WRITING */}
      <section id="writing" className="scroll-mt-24 border-t border-line bg-panel/40 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionLabel n="04">Writing</SectionLabel>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Notes from the build, <span className="font-serif font-normal italic text-mute">shared openly.</span>
              </h2>
              <Link href="/blog/" className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-white/30 hover:bg-white/5">
                All posts <span className="transition group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <LatestPosts />
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line px-6 py-32">
        <div className="pointer-events-none absolute bottom-[-200px] left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <SectionLabel n="05">
            <span>Contact</span>
          </SectionLabel>
          <h2 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            Have a project in mind?
            <br />
            <span className="font-serif font-normal italic text-mute">Let&apos;s build it.</span>
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-medium text-ink transition hover:bg-brand"
          >
            {profile.email}
            <span className="transition group-hover:translate-x-1">↗</span>
          </a>
          <div className="mt-8 flex justify-center gap-6 text-sm text-mute">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-white">
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </section>

    </>
  );
}
