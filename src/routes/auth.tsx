import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — Aarth Electricals" },
      { name: "description", content: "Administrator sign in for Aarth Electricals inquiry dashboard." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }: { data: { user: unknown } }) => {
      if (data.user) navigate({ to: "/admin" });
    });
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    setInfo(null);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/admin" });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        setInfo("Account created. If email confirmation is required, check your inbox, then sign in.");
        setMode("signin");
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-secondary/40 p-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">
        <Link to="/" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent">
          ← Back to site
        </Link>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-primary">
          Admin {mode === "signin" ? "Sign In" : "Sign Up"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Access the Aarth Electricals inquiry dashboard.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border px-3 py-2.5 text-sm outline-none focus:border-accent" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</span>
            <input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border px-3 py-2.5 text-sm outline-none focus:border-accent" />
          </label>
          {err && <p className="text-sm text-red-600">{err}</p>}
          {info && <p className="text-sm text-primary">{info}</p>}
          <button type="submit" disabled={busy}
            className="w-full rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow hover:bg-accent/90 disabled:opacity-50">
            {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <button
          onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setErr(null); setInfo(null); }}
          className="mt-4 w-full text-xs text-muted-foreground hover:text-primary"
        >
          {mode === "signin" ? "Need to create the first admin account? Sign up" : "Already have an account? Sign in"}
        </button>
        <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed">
          The first account you create is automatically granted administrator access.
        </p>
      </div>
    </div>
  );
}
