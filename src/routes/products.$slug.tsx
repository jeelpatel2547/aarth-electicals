import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PRODUCTS, type Product } from "@/lib/site-data";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product not found" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.product;
    return {
      meta: [
        { title: `${p.name} — ${p.capacity} · Aarth Electricals` },
        { name: "description", content: p.short },
        { property: "og:title", content: `${p.name} · Aarth Electricals` },
        { property: "og:description", content: p.short },
        { property: "og:image", content: p.image },
      ],
    };
  },
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="container-x py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block text-accent">View all products →</Link>
    </div>
  ),
});

function ProductDetail() {
  const { product: p } = Route.useLoaderData() as { product: Product };
  const related = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <div>
      <PageHero eyebrow="Product" title={p.name} subtitle={p.capacity} crumbs={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: p.name }]} />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <img src={p.image} alt={p.name} className="w-full rounded-xl border shadow-lg" />
            <div className="mt-6 grid grid-cols-2 gap-3">
              {p.specs.map((s) => (
                <div key={s.label} className="rounded-lg border bg-card p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</div>
                  <div className="mt-0.5 text-sm font-bold text-primary">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-base text-muted-foreground">{p.short}</p>

            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-primary">Key Features</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span>{f}</span></li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-primary">Applications</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.applications.map((a) => (
                  <span key={a} className="rounded-full border bg-secondary px-3 py-1 text-xs font-medium">{a}</span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-primary">Advantages</h2>
              <ul className="mt-3 space-y-1.5">
                {p.advantages.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Get a Quote</div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-primary md:text-4xl">Request pricing & specs for the {p.name}</h2>
            <p className="mt-4 text-muted-foreground">Share your rating, voltage class and quantity — our engineering team will respond with a detailed quotation within 24 hours.</p>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <InquiryForm productContext={p.name} />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold text-primary">Related Products</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to="/products/$slug" params={{ slug: r.slug }} className="group overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img src={r.image} alt={r.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <div className="font-display text-base font-bold text-primary">{r.name}</div>
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent">Details <ArrowRight className="h-3.5 w-3.5" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}