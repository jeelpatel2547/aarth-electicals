import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, ShieldCheck, Factory, Wrench, Zap, Cog, CheckCircle2, Phone } from "lucide-react";
import { COMPANY, PRODUCTS, PROJECT_IMAGES } from "@/lib/site-data";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-steel/40 blur-3xl" />
        <div className="container-x relative grid gap-10 py-20 md:grid-cols-2 md:py-28 items-center">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              <ShieldCheck className="h-3.5 w-3.5" /> ISO-Standard Build · 18+ Years
            </div>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">
              Engineering <span className="text-accent">Reliable Power</span> Solutions.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Aarth Electricals manufactures, repairs and services Power, Distribution, Furnace, ESP and Dry-Type transformers up to 132 kV class — trusted by utilities, EPCs and industry across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition hover:bg-accent/90">
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
                Request a Quote
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                { k: "18+", v: "Years Expertise" },
                { k: "500+", v: "Installations" },
                { k: "132 kV", v: "Max Service Class" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="font-display text-3xl font-extrabold text-accent md:text-4xl">{s.k}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-white/60">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative fade-up">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-accent/30 to-transparent blur-2xl" />
            <img src={PROJECT_IMAGES.img1} alt="3 MVA Power Transformer manufactured by Aarth Electricals" className="relative w-full rounded-2xl border border-white/10 object-cover shadow-2xl" />
            <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-white/10 bg-primary/95 p-4 shadow-xl backdrop-blur md:block">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-accent"><Award className="h-5 w-5 text-white" /></div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Featured</div>
                  <div className="text-sm font-semibold">3 MVA · 11 kV Power Transformer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services grid */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeader eyebrow="What We Do" title="A Complete Transformer Partner" subtitle="From vacuum-cast dry-type manufacturing to on-site 132 kV overhauling — every service delivered in-house." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Factory, title: "Manufacturing", desc: "Power, Distribution, Furnace & Dry-Type transformers up to 5 MVA / 33 kV." },
              { icon: Wrench, title: "Repair & Rewinding", desc: "Complete overhaul, HV/LV rewinding for any make with warranty." },
              { icon: Zap, title: "On-Site Overhauling", desc: "Field service up to 75 MVA in the 132 kV class across India." },
              { icon: Cog, title: "Testing & AMC", desc: "In-house test bay, digital reports & annual maintenance contracts." },
            ].map((s) => (
              <div key={s.title} className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 inline-grid h-12 w-12 place-items-center rounded-lg bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-accent-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <div className="absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-accent/5 transition group-hover:scale-150" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-secondary/40 section-y">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader eyebrow="Our Range" title="Featured Products" subtitle="Ten dedicated product lines, engineered for utility, industry and infrastructure." align="left" />
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 6).map((p) => (
              <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-accent">{p.capacity}</div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-primary">{p.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.short}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent">Details <ArrowRight className="h-3.5 w-3.5" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section-y">
        <div className="container-x grid gap-12 md:grid-cols-2 items-center">
          <div>
            <SectionHeader eyebrow="Why Aarth" title="Built on Engineering, Backed by Trust" align="left" />
            <ul className="mt-8 space-y-4">
              {[
                "18+ years of hands-on transformer engineering",
                "In-house German HEDRICH vacuum casting plant",
                "500+ successful installations across India",
                "Full pre-dispatch test bay with digital reports",
                "24×7 breakdown & emergency response",
                "Written warranty on every manufactured & repaired unit",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm text-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img src={PROJECT_IMAGES.img4} alt="Dry Type Transformer Repair" className="rounded-xl border shadow-lg" />
            <div className="absolute -bottom-6 -right-6 rounded-xl border bg-card p-5 shadow-xl">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Manufacturing</div>
              <div className="font-display text-2xl font-bold text-primary">Up to 5 MVA</div>
              <div className="text-xs text-muted-foreground">in 33 kV class</div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent via-accent to-[oklch(0.48_0.22_25)] text-accent-foreground">
        <div className="container-x relative py-16 md:py-20 text-center">
          <h2 className="font-display text-3xl font-extrabold md:text-5xl">Have a Transformer Requirement?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">Get an engineering-backed quote within 24 hours — for manufacturing, repair or on-site service.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Request Quotation <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${COMPANY.phonePrimary}`} className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20">
              <Phone className="h-4 w-4" /> {COMPANY.phonePrimaryFmt}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center", dark = false }: { eyebrow?: string; title: string; subtitle?: string; align?: "center" | "left"; dark?: boolean }) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <div className={`mb-2 text-xs font-bold uppercase tracking-[0.25em] ${dark ? "text-accent" : "text-accent"}`}>{eyebrow}</div>}
      <h2 className={`font-display text-3xl font-extrabold md:text-4xl ${dark ? "text-white" : "text-primary"}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-base ${dark ? "text-white/70" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
  );
}

// Also re-export so pages can reuse.
export { SectionHeader as PageSectionHeader };
