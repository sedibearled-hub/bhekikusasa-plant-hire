import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em]",
        tone === "light" ? "text-amber" : "text-ink/60",
      )}
    >
      <span className={cn("h-px w-6", tone === "light" ? "bg-amber" : "bg-ink/40")} />
      {children}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <section className="bg-hero text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-amber/20 blur-3xl" />
      <div className="container-x py-20 md:py-28 relative">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="mt-5 font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg text-white/70 text-balance">{description}</p>
        )}
      </div>
    </section>
  );
}

export function Stat({ value, label, sub }: { value: ReactNode; label: string; sub?: string }) {
  return (
    <div className="border-l-2 border-amber pl-4">
      <div className="font-display text-4xl md:text-5xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">{label}</div>
      {sub && <div className="mt-1 text-xs text-ink/55">{sub}</div>}
    </div>
  );
}