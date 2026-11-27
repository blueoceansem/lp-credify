import { useEffect, useState } from "react";
import { useInView } from "./hooks";
import { Search, ScanFace, CircleCheck } from "lucide-react";
import { CTA, Eyebrow, Approved } from "./Primitives";
import logo from "@/assets/credify-logo.png.asset.json";

const steps = [
  { icon: Search, n: "01 · Análise", d: "Mais de 500 fontes: Receita Federal, tribunais, bases veiculares e bureaus de crédito.", tag: "+500 fontes" },
  { icon: ScanFace, n: "02 · Validação", d: "Prova de vida, banco de faces e documentoscopia.", tag: "biometria e documentos" },
  { icon: CircleCheck, n: "03 · Decisão com o Decisionfy", d: "Aplica a sua política e devolve aprovação, revisão manual ou recusa. A IA sugere regras e você aprova.", tag: "aprovar · revisar · recusar" },
];

export function Solution() {
  const { ref, inView } = useInView<HTMLElement>(0.25);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const ts = [1, 2, 3].map((n) => setTimeout(() => setActive(n), n * 450));
    return () => ts.forEach(clearTimeout);
  }, [inView]);
  const p = active / 3;
  return (
    <section id="como-funciona" ref={ref} className="bg-navy relative text-primary-foreground">
      <div className="relative flex items-center overflow-hidden">
        <div className="grid-lines-dark pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-primary/40 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2">
          <div>
            <Eyebrow dark>Ecossistema Credify</Eyebrow>
            <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight md:text-5xl">Da consulta à decisão. <span className="text-accent">Uma integração só.</span></h2>
            <p className="mt-5 max-w-lg text-lg text-primary-foreground/70">Análise, validação e decisão na mesma plataforma, com cada etapa registrada e pronta para auditoria.</p>
            <img src={logo.url} alt="Credify" className="mt-8 h-8 w-auto brightness-0 invert" />
            <div className="mt-8"><CTA>Quero decidir crédito com a Credify</CTA></div>
          </div>
          <div className="relative pl-10">
            <div className="absolute top-6 bottom-6 left-[19px] w-0.5 bg-primary-foreground/15" />
            <div className="absolute top-6 left-[19px] w-0.5 bg-accent shadow-[0_0_16px_var(--accent)] transition-all duration-300" style={{ height: `calc(${p * 100}% - 48px)` }} />
            <div className="space-y-6">
              {steps.map((s, i) => {
                const on = active > i;
                return (
                  <div key={s.n} className="relative">
                    <span className={`absolute top-6 -left-10 grid h-10 w-10 place-items-center rounded-full border-2 transition-all duration-500 ${on ? "border-accent bg-primary animate-pulse-ring" : "border-primary-foreground/20 bg-navy-800"}`}>
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div className={`ml-4 rounded-2xl border p-6 transition-all duration-700 ${on ? "border-accent/40 bg-navy-700 opacity-100" : "border-primary-foreground/10 bg-navy-800/60 opacity-50"}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="min-w-0 text-lg font-semibold">{s.n}</h3>
                        <span className="shrink-0 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs whitespace-nowrap text-accent">{s.tag}</span>
                      </div>
                      <div className={`grid transition-all duration-700 ${on ? "mt-3 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <p className="overflow-hidden text-sm leading-relaxed text-primary-foreground/70">{s.d}</p>
                      </div>
                      {i === 2 && active >= 3 && <Approved className="animate-stamp mt-4 bg-card shadow-[0_0_30px_var(--success)]" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
