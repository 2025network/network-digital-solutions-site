import Link from "next/link";
import { navItems } from "./site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071225]/95 text-white backdrop-blur">
      <nav className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label="Network Digital Solutions home">
            <span className="grid size-11 place-items-center rounded-lg bg-violet-600 font-bold">
              NDS
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.22em]">
              Network Digital Solutions
            </span>
          </Link>
          <div className="hidden items-center gap-5 text-sm font-medium text-slate-200 xl:flex">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} className="transition hover:text-white">
                {label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#071225] transition hover:bg-violet-100"
          >
            Get a Quote
          </Link>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 text-sm font-medium text-slate-200 xl:hidden">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="shrink-0 rounded-md border border-white/10 px-3 py-2 transition hover:bg-white hover:text-[#071225]"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#071225] px-5 py-10 text-slate-300 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
        <div>
          <p className="font-bold text-white">Network Digital Solutions</p>
          <p className="mt-2 text-sm">Professional websites, managed setup, and ongoing support.</p>
        </div>
        <div className="text-sm">
          <p>08130095159</p>
          <p>networkdigitalsolution2026@gmail.com</p>
          <p>www.networkdigitalsolutions.com</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsappButton() {
  return (
    <a
      href="https://wa.me/2348130095159"
      aria-label="Chat with Network Digital Solutions on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-emerald-500 text-lg font-bold text-white shadow-xl shadow-emerald-950/30 transition hover:scale-105 hover:bg-emerald-600"
    >
      WA
    </a>
  );
}

export function PageHero({
  label,
  title,
  copy,
}: {
  label: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="bg-[#071225] px-5 py-20 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-200">{label}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{copy}</p>
      </div>
    </section>
  );
}
