import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Approved, Symbol } from "./Primitives";
import logo from "@/assets/credify-logo.png.asset.json";

const fields = [
  { n: "nome", l: "Nome*", t: "text" },
  { n: "email", l: "E-mail corporativo*", t: "email" },
  { n: "celular", l: "Celular*", t: "tel" },
  { n: "cnpj", l: "CNPJ da empresa*", t: "text" },
];

function Field({ n, l, t, area }: { n: string; l: string; t?: string; area?: boolean }) {
  const cls = "peer w-full rounded-xl border border-input bg-background px-4 pt-6 pb-2 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";
  return (
    <label className="relative block">
      {area ? <textarea name={n} required placeholder=" " rows={4} className={`${cls} resize-none`} /> : <input name={n} type={t} required placeholder=" " className={cls} />}
      <span className="pointer-events-none absolute top-4 left-4 text-sm text-muted-foreground transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">{l}</span>
    </label>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <section id="contato" className="bg-navy relative overflow-hidden py-28 text-primary-foreground">
      <div className="grid-lines-dark pointer-events-none absolute inset-0" />
      <Symbol className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-[0.07]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="reveal">
          <Eyebrow dark>Fale com um especialista</Eyebrow>
          <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight md:text-5xl">Vamos desenhar a sua <span className="text-accent">esteira de decisão.</span></h2>
          <p className="mt-5 text-lg text-primary-foreground/70">Fale com um especialista. Retorno em até 1 dia útil.</p>
        </div>
        <div className="reveal rounded-3xl bg-card p-8 text-card-foreground shadow-card">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <Approved className="animate-stamp text-2xl" />
              <p className="mt-8 text-xl font-semibold">Recebemos! Retorno em até 1 dia útil</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">{fields.map((f) => <Field key={f.n} {...f} />)}</div>
              <Field n="mensagem" l="Como podemos ajudar?*" area />
              <button type="submit" className="btn-shine group flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5">
                <span className="relative z-10">Enviar solicitação</span><ArrowRight className="relative z-10 h-4 w-4 transition group-hover:translate-x-1" />
              </button>
              <p className="text-xs leading-relaxed text-muted-foreground">Sua mensagem vai direto para o time comercial e você recebe uma cópia por e-mail. Dados tratados conforme a Política de Privacidade. A Credify não faz empréstimos nem financiamentos. Cuidado com fraudes que usam o nosso nome.</p>
            </form>
          )}
        </div>
      </div>
      <footer className="relative mx-auto mt-24 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/10 px-6 pt-8 text-sm text-primary-foreground/60">
        <span className="rounded-lg bg-card px-3 py-2"><img src={logo.url} alt="Credify" className="h-6 w-auto" /></span>
        <span>© {new Date().getFullYear()} Credify · Datatech desde 2006</span>
      </footer>
    </section>
  );
}
