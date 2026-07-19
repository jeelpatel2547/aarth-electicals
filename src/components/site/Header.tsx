import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { NAV_LINKS, COMPANY, PRODUCTS } from "@/lib/site-data";
import logoAsset from "@/assets/aarth-logo.png.asset.json";
import { whatsappHref } from "@/components/site/WhatsAppFab";

export function Logo({
  dark = false,
  size = "header",
}: {
  dark?: boolean;
  size?: "header" | "footer";
}) {
  const imgSize =
    size === "footer"
      ? "h-12 sm:h-14 md:h-16"
      : "h-8 sm:h-10 md:h-11";
  return (
    <Link
      to="/"
      className="ae-header-logo flex shrink-0 items-center gap-3"
      aria-label="Aarth Electricals — Home"
    >
      <div
        className={`grid place-items-center rounded-md ${
          dark ? "bg-white p-1.5 sm:p-2" : "bg-transparent"
        }`}
      >
        <img
          src={logoAsset.url}
          alt="Aarth Electricals"
          className={`${imgSize} w-auto object-contain`}
          loading="eager"
          decoding="async"
        />
      </div>
    </Link>
  );
}


export function Header() {
  const [open, setOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((n) => {
            const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
            if (n.to === "/products") {
              return (
                <div key={n.to} className="relative" onMouseEnter={() => setProdOpen(true)} onMouseLeave={() => setProdOpen(false)}>
                  <Link to={n.to} className={`text-sm font-medium transition-colors inline-flex items-center gap-1 ${active ? "text-accent" : "text-muted-foreground hover:text-primary"}`}>
                    {n.label} <ChevronDown className="h-3.5 w-3.5" />
                  </Link>
                  {prodOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <div className="w-72 rounded-lg border bg-card p-2 shadow-xl">
                        {PRODUCTS.map((p) => (
                          <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary hover:text-accent">
                            {p.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link key={n.to} to={n.to} className={`text-sm font-medium transition-colors ${active ? "text-accent" : "text-muted-foreground hover:text-primary"}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden xl:flex items-center gap-2">
          <a href={`tel:${COMPANY.phonePrimary}`} className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold text-primary hover:bg-secondary">
            <Phone className="h-4 w-4" /> {COMPANY.phonePrimaryFmt}
          </a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground shadow-sm hover:bg-accent/90">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
        <button className="xl:hidden inline-grid h-10 w-10 place-items-center rounded-md border" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="xl:hidden border-t bg-background max-h-[80vh] overflow-y-auto">
          <div className="container-x flex flex-col py-3">
            {NAV_LINKS.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2.5 text-sm font-medium border-b border-border/40">
                {n.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2">
              <a href={`tel:${COMPANY.phonePrimary}`} className="flex-1 rounded-md border px-3 py-2 text-center text-sm font-medium">Call</a>
              <a href={whatsappHref()} target="_blank" rel="noreferrer" className="flex-1 rounded-md bg-accent px-3 py-2 text-center text-sm font-semibold text-accent-foreground">WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}