import { useEffect, useState, type MouseEvent } from "react";
import { Building2, Gavel, Landmark, Database, ShieldCheck, Clock, Server, Check } from "lucide-react";
import logo from "@/assets/credify-logo.png.asset.json";
import { CTA, Approved, scrollTo } from "./Primitives";
import { useCountUp } from "./hooks";

const sources = [
  { icon: Landmark, label: "Receita" },
  { icon: Gavel, label: "Tribunais" },
  { icon: Database, label: "Bureaus" },
  { icon: Building2, label: "Núclea" },
];

function OrderCard() {
  const [lit, setLit] = useState(0);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const ts = sources.map((_, i) => setTimeout(() => setLit(i + 1), 700 + i * 450));
    const t = setTimeout(() => setGo(true), 700 + sources.length * 450);
    return () => { ts.forEach(clearTimeout); clearTimeout(t); };
  }, []);
  const score = useCountUp(782, go, 1400);
  const pct = score / 1000;
  return (
    <div className="relative">
      <div className="absolute -inset-16 rounded-full bg-primary/20 blur-3xl" />
      <div className="animate-float relative w-full max-w-md rounded-3xl border border-border bg-card p-7 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">Pedido</p>
            <p className="mt-1 text-lg font-semibold">Empresa Alfa Ltda</p>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-primary">#48213</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {sources.map((s, i) => {
            const on = lit > i;
            return (
              <div key={s.label} className={`flex items-center gap-3 rounded-xl border p-3 transition-all duration-500 ${on ? "border-primary/30 bg-secondary" : "border-border opacity-40"}`}>
                <span className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  <s.icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium">{s.label}</span>
                {on && <Check className="ml-auto h-4 w-4 text-success" />}
              </div>
            );
          })}
        </div>
        <div className="mt-7 flex items-center gap-6">
          <div className="relative h-28 w-28">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" strokeWidth="9" className="fill-none stroke-muted" />
              <circle cx="50" cy="50" r="42" strokeWidth="9" strokeLinecap="round" className="fill-none stroke-primary" strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * (1 - pct)} />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div><p className="text-2xl font-bold">{score}</p><p className="text-[10px] text-muted-foreground">de 1000</p></div>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-xs tracking-widest text-muted-foreground uppercase">Decisão</p>
            {score >= 782 ? <Approved className="animate-stamp mt-3 text-base" /> : <p className="mt-3 text-sm text-muted-foreground">Analisando…</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

const words = "Sua política de crédito. Aplicada em milisegundos.".split(" ");

export function Hero() {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  return (
    <section onMouseMove={onMove} className="bg-light-glow relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 transition-transform duration-700" style={{ transform: `translate(${(pos.x - 50) / 8}px, ${(pos.y - 50) / 8}px)` }} />
      <div className="pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-accent/25 blur-3xl transition-all duration-700" style={{ left: `calc(${pos.x}% - 250px)`, top: `calc(${pos.y}% - 250px)` }} />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <img src={logo.url} alt="Credify" className="h-9 w-auto" />
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <button onClick={() => scrollTo("dor")} className="hover:text-primary">O problema</button>
          <button onClick={() => scrollTo("como-funciona")} className="hover:text-primary">Como funciona</button>
          <button onClick={() => scrollTo("para-quem")} className="hover:text-primary">Para quem é</button>
          <button onClick={() => scrollTo("prova")} className="hover:text-primary">Quem confia</button>
        </nav>
        <button onClick={() => scrollTo("contato")} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5">Falar com um especialista</button>
      </header>
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 pt-12 pb-28 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
        <div>
          <span className="animate-word inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />Decisão de crédito para empresas
          </span>
          <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight md:text-6xl">
            {words.map((w, i) => (
              <span key={i} className={`animate-word inline-block pr-[0.25em] ${i >= 4 ? "text-primary" : ""}`} style={{ animationDelay: `${150 + i * 90}ms` }}>{w}</span>
            ))}
          </h1>
          <p className="animate-word mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "900ms" }}>
            Você integra uma vez, consulta mais de 500 fontes e recebe a decisão pronta: aprovar, revisar ou recusar, com triilha de auditoria completa.
          </p>
          <div className="animate-word mt-9 flex flex-wrap gap-4" style={{ animationDelay: "1050ms" }}>
            <CTA>Falar com um especialista</CTA>
            <CTA variant="ghost" onClick={() => scrollTo("como-funciona")}>Ver como funciona</CTA>
          </div>
          <div className="animate-word mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-foreground/80" style={{ animationDelay: "1200ms" }}>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />Datatech desde 2006</span>
            <span className="flex items-center gap-2"><Server className="h-4 w-4 text-primary" />+500 fontes integradas</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" />LGPD · ISO 27001</span>
          </div>
          <p className="mt-6 text-sm font-semibold text-muted-foreground">Retorno em até 1 dia útil. Atendemos empresas (PJ).</p>
        </div>
        <div className="flex justify-center lg:justify-end"><OrderCard /></div>
      </div>
    </section>
  );
}
