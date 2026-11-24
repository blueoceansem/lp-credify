import { Landmark, Database, Smartphone, Cpu, Building2, ShieldCheck, Award, FileCheck2, Lock, ScanFace } from "lucide-react";
import { CTA, Eyebrow } from "./Primitives";
import { useCountUp, useInView } from "./hooks";

const stats = [
  { n: 500, s: "", l: "fontes integradas" },
  { n: 277, s: "M", l: "CPFs estruturados" },
  { n: 129, s: "M", l: "CNPJs e QSA" },
  { n: 750, s: "M", l: "processos judiciais" },
];
const seals = [
  { i: Lock, l: "LGPD" }, { i: Award, l: "ISO 27001" }, { i: Landmark, l: "BACEN · Circular 3.978" }, { i: FileCheck2, l: "BSA/AML" }, { i: ScanFace, l: "NIST FRVT" },
];
const rowA = [{ i: Landmark, l: "Bancos" }, { i: Database, l: "Bureaus" }, { i: Smartphone, l: "Fintechs" }, { i: Cpu, l: "Big techs" }, { i: Building2, l: "FIDCs" }, { i: ShieldCheck, l: "Seguradoras" }];
const rowB = [...rowA].reverse();

function Stat({ s, on }: { s: (typeof stats)[number]; on: boolean }) {
  const v = useCountUp(s.n, on);
  return (
    <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
      <p className="text-4xl font-bold text-primary md:text-5xl">+{v}{s.s}</p>
      <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
    </div>
  );
}
function Strip({ items, rev }: { items: typeof rowA; rev?: boolean }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <div className={`flex w-max gap-4 ${rev ? "animate-marquee-rev" : "animate-marquee"}`}>
        {[...items, ...items, ...items, ...items].map((x, k) => (
          <span key={k} className="flex items-center gap-3 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground/70"><x.i className="h-5 w-5 text-primary" />{x.l}</span>
        ))}
      </div>
    </div>
  );
}

export function Proof() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const years = useCountUp(20, inView, 1800);
  return (
    <section id="prova" className="relative bg-secondary py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow>Quem confia</Eyebrow>
          <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight md:text-5xl">O bureau que te vende dado <span className="text-primary">também compra o nosso.</span></h2>
          <p className="mt-5 text-lg text-muted-foreground">Bancos, bureaus, fintechs e big techs decidem com a Credify, desde 2006.</p>
        </div>
        <div className="reveal mt-14 space-y-4"><Strip items={rowA} /><Strip items={rowB} rev /></div>
        <div ref={ref} className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="relative mx-auto grid h-64 w-64 place-items-center">
            <div className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-primary/30" />
            <div className="absolute inset-6 rounded-full bg-navy shadow-card" />
            <div className="relative text-center text-primary-foreground">
              <p className="text-7xl leading-none font-bold">{years}</p>
              <p className="text-xl font-semibold">anos</p>
              <p className="mt-1 text-xs text-accent">Datatech desde 2006</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{stats.map((s) => <Stat key={s.l} s={s} on={inView} />)}</div>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {seals.map((s, i) => (
            <span key={s.l} className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-700 ${inView ? "border-primary/30 bg-card text-primary shadow-soft" : "border-border text-muted-foreground opacity-40"}`} style={{ transitionDelay: `${1200 + i * 200}ms` }}>
              <s.i className="h-4 w-4" />{s.l}
            </span>
          ))}
        </div>
        <div className="reveal mt-14 flex justify-center"><CTA>Quero decidir com dado de quem o mercado usa</CTA></div>
      </div>
    </section>
  );
}
