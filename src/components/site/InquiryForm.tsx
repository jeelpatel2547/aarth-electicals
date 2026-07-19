import { useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";

export function InquiryForm({ productContext }: { productContext?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErr(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      company_name: String(fd.get("company") ?? "") || null,
      product_service: (productContext ?? String(fd.get("product") ?? "")) || null,
      message: String(fd.get("message") ?? ""),
    };
    try {
      const res = await fetch("/api/public/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.text()) || "Submission failed");
      setState("success");
      form.reset();
    } catch (err) {
      setErr(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-lg border border-accent/30 bg-accent/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-4 font-display text-xl font-bold text-primary">Thank you</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your inquiry has been received. Our engineering team will contact you shortly.
        </p>
        <button onClick={() => setState("idle")} className="mt-6 rounded-md border px-4 py-2 text-sm font-medium hover:bg-secondary">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full name *</label>
          <input required name="name" maxLength={100} className="input-field" placeholder="Your name" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email *</label>
          <input required type="email" name="email" maxLength={255} className="input-field" placeholder="you@company.com" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone *</label>
          <input required name="phone" minLength={4} maxLength={30} className="input-field" placeholder="+91 …" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</label>
          <input name="company" maxLength={120} className="input-field" placeholder="Company name" />
        </div>
      </div>
      {!productContext && (
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Product / Service</label>
          <input name="product" maxLength={120} className="input-field" placeholder="e.g. 2 MVA Distribution Transformer" />
        </div>
      )}
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Requirement *</label>
        <textarea required name="message" maxLength={2000} rows={5} className="input-field" placeholder="Rating, voltage class, quantity, delivery timeline …" />
      </div>
      {err && <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{err}</div>}
      <button disabled={state === "loading"} className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition hover:bg-accent/90 disabled:opacity-60">
        {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {state === "loading" ? "Sending…" : "Submit inquiry"}
      </button>
    </form>
  );
}