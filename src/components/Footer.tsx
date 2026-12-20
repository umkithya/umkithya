import Link from "next/link";
import { profile } from "@/data/profile";
import LocalTime from "./LocalTime";

const sitemap = [
  { href: "/#products", label: "Products" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line px-6 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-serif text-3xl tracking-tight">
              Kithya<span className="text-brand">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mute">
              {profile.role} building secure backend, web and mobile systems from {profile.location}.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-mute">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Phnom Penh · <LocalTime /> <span className="text-white/40">GMT+7</span>
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-widest text-mute">Sitemap</p>
            <ul className="mt-4 space-y-2 text-sm">
              {sitemap.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/75 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-mute">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="text-white/75 transition hover:text-white">
                  Email
                </a>
              </li>
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-white/75 transition hover:text-white">
                    {s.label}
                    <span className="text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* giant outlined name */}
        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none text-center font-serif text-[18vw] leading-[0.8] tracking-tight text-transparent sm:text-[11rem]"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.09)" }}
        >
          {profile.name}
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js & Tailwind CSS.</p>
          <p>
            Icons by{" "}
            <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-white">
              Icons8
            </a>{" "}
            and{" "}
            <a href="https://simpleicons.org" target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-2 hover:text-white">
              Simple Icons
            </a>
            {" · "}
            <a href="#top" className="hover:text-white">
              Back to top ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
