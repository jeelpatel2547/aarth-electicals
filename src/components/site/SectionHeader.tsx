export function SectionHeader({ eyebrow, title, subtitle, align = "center", dark = false }: { eyebrow?: string; title: string; subtitle?: string; align?: "center" | "left"; dark?: boolean }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <div className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent">{eyebrow}</div>}
      <h2 className={`font-display text-3xl font-extrabold md:text-4xl ${dark ? "text-white" : "text-primary"}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-base ${dark ? "text-white/70" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
  );
}