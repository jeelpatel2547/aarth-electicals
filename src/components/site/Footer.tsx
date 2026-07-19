import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Linkedin, Facebook, Instagram } from "lucide-react";
import { COMPANY, NAV_LINKS, PRODUCTS } from "@/lib/site-data";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-4"><Logo dark size="footer" /></div>
          <p className="text-sm leading-relaxed text-white/70">
            18+ years of engineering excellence in manufacturing, repair and servicing of transformers up to 132 kV class.
          </p>
          <div className="mt-5 flex gap-2">
            <a href="#" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-accent"><Linkedin className="h-4 w-4" /></a>
            <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-accent"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-accent"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-accent">Company</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {NAV_LINKS.slice(0, 6).map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-accent">Products</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {PRODUCTS.slice(0, 6).map((p) => (
              <li key={p.slug}><Link to="/products/$slug" params={{ slug: p.slug }} className="hover:text-accent">{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-accent">Contact</h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span>{COMPANY.address.line1}, {COMPANY.address.line2}, {COMPANY.address.line3}</span></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><a href={`tel:${COMPANY.phonePrimary}`}>{COMPANY.phonePrimaryFmt}</a></span></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span><a href={`mailto:${COMPANY.emailPrimary}`}>{COMPANY.emailPrimary}</a></span></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span>{COMPANY.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 md:flex-row">
          <div>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</div>
          <div>Proprietor: {COMPANY.proprietor} · GST Registered</div>
        </div>
        <div className="container-x pb-5 text-center text-xs text-white/50">
          Developed by <span className="font-medium text-white/80">Jainil Patel</span> &amp; <span className="font-medium text-white/80">Jeel Patel</span>
        </div>
      </div>
    </footer>
  );
}