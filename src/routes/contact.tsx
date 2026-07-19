import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { InquiryForm } from "@/components/site/InquiryForm";
import { COMPANY } from "@/lib/site-data";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Aarth Electricals — Vadodara, Gujarat" },
      { name: "description", content: "Contact Aarth Electricals for transformer quotations, repair inquiries and on-site service. Vadodara, Gujarat — +91 91069 36578." },
      { property: "og:title", content: "Contact Aarth Electricals" },
      { property: "og:description", content: "Get in touch for quotations, repair or on-site service." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div>
      <PageHero eyebrow="Contact" title="Let's Talk Transformers" subtitle="Get an engineering-backed quote within 24 hours — for manufacturing, repair or on-site service." crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]} />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <SectionHeader eyebrow="Reach Us" title="We're Here to Help" align="left" />
            <div className="mt-6 space-y-4">
              {[
                { icon: MapPin, label: "Factory & Office", val: `${COMPANY.address.line1}, ${COMPANY.address.line2}, ${COMPANY.address.line3}` },
                { icon: Phone, label: "Phone", val: COMPANY.phonePrimaryFmt, href: `tel:${COMPANY.phonePrimary}` },
                { icon: Mail, label: "Email", val: `${COMPANY.emailPrimary} · ${COMPANY.emailSales}`, href: `mailto:${COMPANY.emailPrimary}` },
                { icon: Clock, label: "Business Hours", val: COMPANY.hours },
              ].map((c) => (
                <div key={c.label} className="flex gap-4 rounded-xl border bg-card p-4 shadow-sm">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><c.icon className="h-5 w-5" /></div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</div>
                    <div className="mt-0.5 text-sm text-foreground">{c.href ? <a href={c.href} className="hover:text-accent">{c.val}</a> : c.val}</div>
                  </div>
                </div>
              ))}
              <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20b858]">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-3 rounded-xl border bg-card p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-primary">Send an Inquiry</h2>
            <p className="mt-1 text-sm text-muted-foreground">Fill in the form — our engineering team will respond within 24 hours.</p>
            <div className="mt-6">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <div className="overflow-hidden rounded-xl border shadow-sm">
            <iframe
              title="Aarth Electricals Location"
              src="https://maps.google.com/maps?q=22.113389,73.180639&z=16&output=embed"
              className="h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="border-t bg-muted/30 px-4 py-3 text-sm flex items-center justify-between gap-3">
              <span className="text-muted-foreground">22°06'48.2"N 73°10'50.3"E</span>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=22.113389,73.180639"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent hover:underline"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}