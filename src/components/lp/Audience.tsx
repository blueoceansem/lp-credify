import { useState, type MouseEvent } from "react";
import { Check, Landmark, Truck, Smartphone } from "lucide-react";
import { CTA, Eyebrow } from "./Primitives";

const tabs = [
  { icon: Landmark, short: "Crédito estruturado", t: "CRÉDITO ESTRUTURADO · FIDC, fomento, financeira", q: "“O cedente parece saudável. O sacado paga?”" },
  { icon: Truck, short: "Distribuição", t: "DISTRIBUIÇÃO E ATACADO · venda a prazo", q: "“Limite errado custa venda, não só inadimplência.”" },
  { icon: Smartphone, short: "Fintech", t: "FINTECHS E INSTITUIÇÕES DE PAGAMENTO", q: "“Quatro fornecedores, quatro integrações, quatro contratos.”" },
];

function Scene({ i }: { i: number }) {
  if (i === 0)
    return (
      <>
        <Row l="Cedente" r={<b className="text-success">Saudável</b>} />
        <Row l="Sacado · pagamento registrado" r={<Check className="h-4 w-4 text-success" />} />
        <Row l="Liquidez real" r={<Check className="h-4 w-4 text-success" />} />
        <Badge>APROVAR COM LIMITE</Badge>
      </>
    );
  if (i === 1)
    return (
      <>
        <Row l="Cliente" r={<b>Distribuidora Beta</b>} />
        <Row l="Histórico de pagamento" r={<Check className="h-4 w-4 text-success" />} />
        <Row l="Limite sugerido" r={<b className="text-primary">R$ 180.000</b>} />
        <Badge>APROVAR COM LIMITE</Badge>
      </>
    );
  return (
    <>
      <Row l="Cadastro" r={<Check className="h-4 w-4 text-success" />} />
      <Row l="Biometria" r={<Check className="h-4 w-4 text-success" />} />
      <Row l="Decisão" r={<b className="text-success">Aprovado</b>} />
      <Badge>APROVADO</Badge>
    </>
  );
}
const Row = ({ l, r }: { l: string; r: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-3 border-b border-border py-4 text-sm"><span className="text-muted-foreground">{l}</span><span className="shrink-0 text-right">{r}</span></div>
);
const Badge = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-6 rounded-xl bg-success/10 py-3 text-center text-sm font-bold tracking-[0.15em] text-success">{children}</div>
);

export function Audience() {
  const [tab, setTab] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 14, y: (px - 0.5) * 14, gx: px * 100, gy: py * 100 });
  };
  return (
    <section id="para-quem" className="bg-light-glow relative overflow-hidden py-20">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>Para quem é</Eyebrow>
          <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight md:text-5xl">Feito para quem decide <span className="text-primary">crédito e risco.</span></h2>
        </div>
        <div className="reveal mt-10 grid items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 space-y-4">
            {tabs.map((t, i) => (
              <button key={t.t} onClick={() => setTab(i)} className={`group flex w-full items-start gap-5 rounded-2xl border p-6 text-left transition-all duration-500 ${tab === i ? "border-primary bg-card shadow-card" : "border-border bg-card/60 hover:border-primary/40"}`}>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-all duration-500 ${tab === i ? "bg-primary text-primary-foreground rotate-0" : "bg-secondary text-primary group-hover:-rotate-6"}`}><t.icon className="h-6 w-6" /></span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wider text-primary">{t.t}</span>
                  <span className="mt-2 block text-base font-medium break-words md:text-lg">{t.q}</span>
                </span>
              </button>
            ))}
            <div className="pt-4"><CTA>Quero a Credify na minha operação</CTA></div>
          </div>
          <div className="min-w-0 [perspective:1200px]">
            <div onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0, gx: 50, gy: 50 })} className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-card transition-transform duration-200" style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
              <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, oklch(1 0 0 / 0.7), transparent 45%)` }} />
              <div className="relative flex gap-1 rounded-full bg-muted p-1">
                {tabs.map((t, i) => (
                  <button key={t.short} onClick={() => setTab(i)} className={`min-w-0 flex-1 rounded-full px-2 py-2 text-[11px] leading-tight sm:px-3 sm:text-xs font-semibold transition-all ${tab === i ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{t.short}</button>
                ))}
              </div>
              <div className="relative mt-4 overflow-hidden">
                <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${tab * 100}%)` }}>
                  {tabs.map((_, i) => <div key={i} className="w-full shrink-0"><Scene i={i} /></div>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
