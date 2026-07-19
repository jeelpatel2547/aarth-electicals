import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CLIENTS, TESTIMONIALS } from "@/lib/site-data";
import { Star } from "lucide-react";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Our Clients — Trusted by Utilities, EPCs & Industry" },
      { name: "description", content: "Aarth Electricals is trusted by leading utilities, EPC contractors and industrial groups across India." },
      { property: "og:title", content: "Our Clients & Testimonials" },
      { property: "og:description", content: "A client list that speaks for our engineering." },
    ],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  return (
    <div>
      <PageHero eyebrow="Our Clients" title="Trusted by India's Leading Names" subtitle="From national utilities to private EPC groups — the client list that our engineering has earned." crumbs={[{ label: "Home", to: "/" }, { label: "Clients" }]} />

      <section className="section-y">
        <div className="container-x">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CLIENTS.map((c) => (
              <div key={c} className="grid h-24 place-items-center rounded-xl border bg-card text-center text-sm font-semibold uppercase tracking-wider text-primary shadow-sm transition hover:-translate-y-1 hover:border-accent hover:shadow-md">
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 section-y">
        <div className="container-x">
          <SectionHeader eyebrow="Testimonials" title="What Our Clients Say" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-xl border bg-card p-6 shadow-sm">
                <div className="flex text-accent">{[0,1,2,3,4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                <p className="mt-4 text-sm italic text-foreground">"{t.quote}"</p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}