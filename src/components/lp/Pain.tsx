import { useEffect, useState } from "react";
import { FileSpreadsheet, Search, Mail, Plug, ShieldAlert, TrendingDown, Users, Layers, Scale, BarChart3, UserCheck, Link2, ListChecks, Gavel, FileSearch } from "lucide-react";
import { CTA, Eyebrow, Symbol } from "./Primitives";
import { useInView } from "./hooks";

const pains = [
  { icon: ShieldAlert, t: "Aprova quem não devia", d: "Inadimplência e fraude entram.", bi: Scale, bt: "A mesma política em todo pedido", bd: "Regras suas, score de 0 a 1000." },
  { icon: TrendingDown, t: "Recusa quem pagaria", d: "Limite errado derruba venda.", bi: BarChart3, bt: "Dado que mostra se paga", bd: "Indicadores da Núclea no perfil." },
  { icon: Users, t: "Análise manual", d: "Mais pedidos pedem mais gente.", bi: UserCheck, bt: "Equipe só nas exceções", bd: "O sistema decide o resto." },
  { icon: Layers, t: "Quatro fornecedores", d: "Quatro contratos e integrações.", bi: Link2, bt: "Uma integração", bd: "Um contrato, uma API." },
];

const loose = [
  { icon: FileSpreadsheet, l: "Planilha", rot: -12, x: -30, y: -20 },
  { icon: Search, l: "Consulta bureau", rot: 9, x: 20, y: -10 },
  { icon: Mail, l: "E-mail", rot: -6, x: -15, y: 25 },
  { icon: Plug, l: "API fornecedor", rot: 14, x: 30, y: 15 },
];
const panel = [
  { icon: FileSearch, l: "Consultas" },
  { icon: Gavel, l: "Decisão" },
  { icon: ListChecks, l: "Regras" },
  { icon: ShieldAlert, l: "Auditoria" },
];

function PainCard({ p, i, flipped }: { p: (typeof pains)[number]; i: number; flipped: boolean }) {
  return (
    <div className={`flip reveal lg:h-56 ${flipped ? "is-flipped" : ""}`} style={{ transitionDelay: `${i * 100}ms` }}>
      <div className="flip-inner h-full">
        <div className="flip-face flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-destructive/10 text-destructive"><p.icon className="h-6 w-6" /></span>
          <h3 className="mt-5 text-lg font-semibold">{p.t}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
        </div>
        <div className="flip-face flip-back flex flex-col rounded-2xl bg-navy p-6 text-primary-foreground shadow-card">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground"><p.bi className="h-6 w-6" /></span>
          <h3 className="mt-5 text-lg font-semibold">{p.bt}</h3>
          <p className="mt-2 text-sm text-primary-foreground/70">{p.bd}</p>
        </div>
      </div>
    </div>
  );
}

export function Pain() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [auto, setAuto] = useState(-1);
  const cards = useInView<HTMLDivElement>(0.3);
  useEffect(() => {
    if (!cards.inView) return;
    const ts = pains.map((_, i) => setTimeout(() => setAuto(i), 900 + i * 500));
    const back = setTimeout(() => setAuto(-1), 900 + pains.length * 500 + 1800);
    return () => { ts.forEach(clearTimeout); clearTimeout(back); };
  }, [cards.inView]);
  return (
    <section id="dor" className="relative bg-background pt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>O custo de decidir sem política</Eyebrow>
            <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight md:text-5xl">Aprovar errado custa. <span className="text-primary">Recusar errado também.</span></h2>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">Planilha, análise manual e vários fornecedores: decisão lenta e desigual.</p>
          </div>
          <div ref={ref} className="relative flex h-80 items-center justify-between gap-6">
            <div className="relative h-full w-1/2">
              {loose.map((c, i) => (
                <div key={c.l} className="absolute left-1/2 top-1/2 flex w-40 items-center gap-2 rounded-xl border border-border bg-card px-3 py-3 text-sm font-medium shadow-soft transition-all duration-1000 ease-out"
                  style={{ transitionDelay: `${i * 180}ms`, transform: inView ? `translate(calc(-50% + 140%), calc(-50% + ${(i - 1.5) * 52}px)) rotate(0deg) scale(.6)` : `translate(calc(-50% + ${c.x}px), calc(-50% + ${(i - 1.5) * 64 + c.y}px)) rotate(${c.rot}deg)`, opacity: inView ? 0 : 1 }}>
                  <c.icon className="h-4 w-4 text-muted-foreground" />{c.l}
                </div>
              ))}
              <span className="absolute top-1/2 right-0 -translate-y-1/2 text-2xl tracking-widest text-primary/50">- - →</span>
            </div>
            <div className="w-1/2 rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-center gap-2 border-b border-border pb-3"><Symbol className="h-6 w-6" /><span className="font-semibold">Credify</span></div>
              <ul className="mt-3 space-y-2">
                {panel.map((p, i) => (
                  <li key={p.l} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-700 ${inView ? "bg-secondary text-primary opacity-100" : "opacity-30"}`} style={{ transitionDelay: `${700 + i * 180}ms` }}>
                    <p.icon className="h-4 w-4" />{p.l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div ref={cards.ref} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((p, i) => <PainCard key={p.t} p={p} i={i} flipped={auto === i} />)}
        </div>
        <div className="reveal mt-10 flex justify-center"><CTA>Quero parar de decidir no achismo</CTA></div>
      </div>
    </section>
  );
}
