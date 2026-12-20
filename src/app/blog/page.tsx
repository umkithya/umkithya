import type { Metadata } from "next";
import Nav from "@/components/Nav";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Blog — Um Kithya",
  description: "Notes and articles on backend, web and mobile development: Spring Boot, Flutter, Next.js, DevOps and security.",
};

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main className="relative mx-auto max-w-6xl px-6 pb-24 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />
        <div className="relative">
          <div className="rise mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">
            <span className="text-brand">✦</span>
            <span className="h-px w-8 bg-line" />
            Blog
          </div>
          <h1 className="rise max-w-3xl text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl" style={{ animationDelay: "80ms" }}>
            Things I&apos;ve learned, <span className="font-serif font-normal italic text-mute">written down.</span>
          </h1>
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-mute" style={{ animationDelay: "160ms" }}>
            Practical notes on backend, web and mobile development — from building secure systems in insurance and finance.
          </p>
          <div className="rise mt-14" style={{ animationDelay: "240ms" }}>
            <BlogList />
          </div>
        </div>
      </main>
    </>
  );
}
