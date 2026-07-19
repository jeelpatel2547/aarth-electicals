import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHero } from "@/components/site/PageHero";
import { PROJECTS_GALLERY } from "@/lib/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Transformer Manufacturing & On-Site Photos" },
      { name: "description", content: "Photos from the Aarth Electricals factory floor, dispatch bay and on-site installations." },
      { property: "og:title", content: "Photo Gallery" },
      { property: "og:description", content: "Transformer manufacturing & installation photography." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(PROJECTS_GALLERY.map((p) => p.category)))], []);
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const items = active === "All" ? PROJECTS_GALLERY : PROJECTS_GALLERY.filter((p) => p.category === active);

  return (
    <div>
      <PageHero eyebrow="Gallery" title="Inside Our Works & On-Site" subtitle="A visual record of manufacturing, dispatch and on-site installations." crumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]} />
      <section className="section-y">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setActive(c)} className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${active === c ? "bg-accent text-accent-foreground" : "border bg-card hover:border-accent"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <button key={i} onClick={() => setLightbox(p.src)} className="group overflow-hidden rounded-xl border bg-card shadow-sm transition hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img src={p.src} alt={p.caption} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-3 text-left text-xs font-medium text-muted-foreground">{p.caption}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
      {lightbox && (
        <div onClick={() => setLightbox(null)} className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-6 cursor-zoom-out">
          <img src={lightbox} alt="Enlarged view" className="max-h-[90vh] max-w-full rounded-lg" />
        </div>
      )}
    </div>
  );
}