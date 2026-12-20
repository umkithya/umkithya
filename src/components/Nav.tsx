import Link from "next/link";

const links = [
  { href: "/#products", label: "Products" },
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-line bg-ink/70 py-2 pl-5 pr-2 backdrop-blur-xl">
        <Link href="/" className="font-serif text-xl tracking-tight">
          Kithya<span className="text-brand">.</span>
        </Link>
        <ul className="hidden items-center gap-1 text-sm text-mute sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-full px-3 py-1.5 transition hover:bg-white/5 hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-brand"
        >
          Hire me
        </Link>
      </nav>
    </header>
  );
}
