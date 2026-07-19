import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { COMPANY, PROJECT_IMAGES } from "@/lib/site-data";
import { Target, Eye, Award, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aarth Electricals — 18+ Years of Transformer Engineering" },
      { name: "description", content: "Aarth Electricals is a Vadodara-based transformer manufacturer, repairer and service company led by Dhaval V. Patel with over 18 years of engineering expertise." },
      { property: "og:title", content: "About Aarth Electricals" },
      { property: "og:description", content: "18+ years of transformer manufacturing, repair and service from Vadodara, Gujarat." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <PageHero eyebrow="About Us" title="Engineering Reliable Power Since Day One" subtitle="A Vadodara-based transformer specialist trusted by utilities, EPCs and industry across Western India." crumbs={[{ label: "Home", to: "/" }, { label: "About" }]} />

      <section className="section-y">
        <div className="container-x grid gap-12 md:grid-cols-2 items-center">
          <img src={PROJECT_IMAGES.img2} alt="Aarth Electricals factory floor" className="rounded-xl border shadow-lg" />
          <div>
            <SectionHeader eyebrow="Company Profile" title="Precision Transformers, Built to Last" align="left" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {COMPANY.name} is a proprietorship firm led by <strong className="text-primary">{COMPANY.proprietor}</strong>, with 18+ years of specialised experience in the transformer industry. Operating from our purpose-built factory at Aatmiya-2 Industrial Park near Vadodara, we manufacture Power, Distribution, Furnace, ESP and Dry-Type transformers up to 5 MVA in the 33 kV class — and repair / service transformers up to 75 MVA in the 132 kV class at customer sites across India.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our engineering DNA is built on the principle that every transformer must be right — first time, every time. From CRGO core cutting to vacuum-cast HEDRICH resin coils, from HV impulse testing to on-site commissioning — every process is owned in-house.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 section-y">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { icon: Target, title: "Our Mission", body: "To deliver dependable, precision-engineered transformer solutions that power industry with zero-compromise on quality, safety and lifecycle value." },
              { icon: Eye, title: "Our Vision", body: "To be Western India's most trusted transformer partner — recognised for engineering integrity, technical depth and unwavering customer support." },
            ].map((v) => (
              <div key={v.title} className="rounded-xl border bg-card p-8 shadow-sm">
                <div className="inline-grid h-12 w-12 place-items-center rounded-lg bg-accent/10 text-accent"><v.icon className="h-6 w-6" /></div>
                <h3 className="mt-4 font-display text-xl font-bold text-primary">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Milestones" title="Our Journey" />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              { year: "2007", title: "Founded", desc: "Started as a specialised transformer repair unit in Vadodara." },
              { year: "2012", title: "In-house Manufacturing", desc: "Commissioned oil-cooled transformer manufacturing up to 2 MVA." },
              { year: "2018", title: "HEDRICH Plant", desc: "Installed German vacuum casting plant for dry-type coils." },
              { year: "2024", title: "132 kV Class Service", desc: "Extended on-site service capability up to 75 MVA / 132 kV." },
            ].map((m) => (
              <div key={m.year} className="relative rounded-xl border bg-card p-6 shadow-sm">
                <TrendingUp className="mb-3 h-5 w-5 text-accent" />
                <div className="font-display text-3xl font-extrabold text-accent">{m.year}</div>
                <div className="mt-1 font-display text-lg font-bold text-primary">{m.title}</div>
                <div className="mt-2 text-xs text-muted-foreground">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Leadership" title="Meet the Proprietor" dark />
          <div className="mx-auto mt-10 max-w-xl rounded-xl border border-white/10 bg-white/5 p-8 text-center">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-accent">
              <Award className="h-10 w-10 text-white" />
            </div>
            <div className="mt-4 font-display text-2xl font-bold">{COMPANY.proprietor}</div>
            <div className="text-xs uppercase tracking-wider text-accent">Proprietor & Chief Engineer</div>
            <p className="mt-4 text-sm text-white/70">
              With 18+ years in transformer engineering, Dhavalbhai personally oversees every design, build and service delivery — bringing hands-on rigour to every project.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}