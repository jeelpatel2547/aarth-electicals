import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({ eyebrow, title, subtitle, crumbs }: { eyebrow?: string; title: string; subtitle?: string; crumbs?: { label: string; to?: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x relative py-20 md:py-24">
        {eyebrow && <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</div>}
        <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-white/75 md:text-lg">{subtitle}</p>}
        {crumbs && (
          <nav className="mt-6 flex flex-wrap items-center gap-1 text-xs text-white/60">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1">
                {c.to ? <Link to={c.to} className="hover:text-accent">{c.label}</Link> : <span className="text-white">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3" />}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}