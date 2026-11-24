import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase ${
        dark ? "border-primary-foreground/20 bg-primary-foreground/5 text-accent" : "border-primary/20 bg-secondary text-primary"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
      {children}
    </span>
  );
}

export function CTA({ children, variant = "primary", onClick }: { children: ReactNode; variant?: "primary" | "ghost" | "ghostDark"; onClick?: () => void }) {
  const base = "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5";
  const v =
    variant === "primary"
      ? "btn-shine bg-primary text-primary-foreground shadow-soft hover:shadow-card"
      : variant === "ghost"
        ? "border border-primary/25 bg-card text-primary hover:border-primary"
        : "border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10";
  return (
    <button type="button" onClick={onClick ?? (() => scrollTo("contato"))} className={`${base} ${v}`}>
      <span className="relative z-10">{children}</span>
      <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

export function Approved({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex -rotate-8 items-center gap-1.5 rounded-lg border-2 border-success px-3 py-1 text-sm font-bold tracking-[0.2em] text-success ${className}`}>
      APROVADO
    </span>
  );
}

export function Symbol({ className = "" }: { className?: string }) {
  // Credify symbol: red square with stacked white ovals
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <rect width="100" height="100" rx="8" className="fill-brand-red" />
      {[
        [30, 20, 8, 6],
        [22, 34, 11, 7],
        [20, 50, 14, 8],
        [28, 67, 17, 9],
        [48, 82, 21, 9],
      ].map(([cx, cy, rx, ry], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} className="fill-primary-foreground" />
      ))}
    </svg>
  );
}
