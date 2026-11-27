import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { ArrowRight, Loader2, Linkedin, Instagram, Facebook, Youtube } from "lucide-react";
import { Eyebrow, Approved } from "./Primitives";
import logo from "@/assets/credify-logo.png.asset.json";
import { maskPhone, maskCnpj, isValidPhone, isValidCnpj, isFreeEmail, readTracking, submitLead, trackLead } from "@/lib/lead";

export const PRIVACY_URL = "https://www.credify.com.br/legal/privacidade";
const segments = ["Crédito estruturado", "Distribuição / atacado", "Fintech / IP", "Outro"];
const socials = [
  { i: Linkedin, l: "LinkedIn", h: "https://br.linkedin.com/company/credify-brasil" },
  { i: Instagram, l: "Instagram", h: "https://www.instagram.com/credify.brasil/" },
  { i: Facebook, l: "Facebook", h: "https://www.facebook.com/CredifyBrasilOficial" },
  { i: Youtube, l: "YouTube", h: "https://www.youtube.com/@credifybr" },
];

const inputCls = "peer w-full rounded-xl border bg-background px-4 pt-6 pb-2 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10";
const labelCls = "pointer-events-none absolute top-4 left-4 text-sm text-muted-foreground transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs";

type Vals = { nome: string; email: string; celular: string; cnpj: string; segmento: string; mensagem: string };
const empty: Vals = { nome: "", email: "", celular: "", cnpj: "", segmento: "", mensagem: "" };

export function Contact() {
  const [v, setV] = useState<Vals>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Vals, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [tracking, setTracking] = useState<Record<string, string>>({});
  useEffect(() => setTracking(readTracking()), []);

  const errors: Partial<Record<keyof Vals, string | undefined>> = {
    nome: v.nome.trim().length < 2 ? "Informe seu nome." : undefined,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ? undefined : "Informe um e-mail válido.",
    celular: isValidPhone(v.celular) ? undefined : "Informe um celular com DDD.",
    cnpj: isValidCnpj(v.cnpj) ? undefined : "CNPJ inválido.",
    segmento: v.segmento ? undefined : "Selecione o segmento.",
  };
  const set = (k: keyof Vals) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    let val = e.target.value;
    if (k === "celular") val = maskPhone(val);
    if (k === "cnpj") val = maskCnpj(val);
    setV((s) => ({ ...s, [k]: val }));
  };
  const blur = (k: keyof Vals) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k: keyof Vals) => touched[k] && errors[k];

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ nome: true, email: true, celular: true, cnpj: true, segmento: true });
    if (Object.values(errors).some(Boolean)) return;
    setStatus("sending");
    try {
      await submitLead({ ...v, ...tracking, pagina: window.location.href });
      trackLead(v.segmento);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const field = (k: keyof Vals, l: string, t = "text", extra = {}) => (
    <div>
      <label className="relative block">
        <input name={k} type={t} value={v[k]} onChange={set(k)} onBlur={blur(k)} placeholder=" " aria-invalid={!!show(k)} className={`${inputCls} ${show(k) ? "border-destructive" : "border-input"}`} {...extra} />
        <span className={labelCls}>{l}</span>
      </label>
      {show(k) && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>}
      {k === "email" && !errors.email && isFreeEmail(v.email) && <p className="mt-1 text-xs text-muted-foreground">Dica: use o e-mail da empresa para agilizar o retorno.</p>}
    </div>
  );

  return (
    <section id="contato" className="bg-navy relative overflow-hidden pt-20 pb-28 text-primary-foreground md:pb-10">
      <div className="grid-lines-dark pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="reveal">
          <Eyebrow dark>Fale com um especialista</Eyebrow>
          <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight md:text-5xl">Vamos desenhar a sua <span className="text-accent">esteira de decisão.</span></h2>
          <p className="mt-5 text-lg text-primary-foreground/70">Fale com um especialista. Retorno em até 1 dia útil.</p>
        </div>
        <div className="reveal rounded-3xl bg-card p-6 text-card-foreground shadow-card sm:p-8">
          {status === "sent" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <Approved className="animate-stamp text-2xl" />
              <p className="mt-8 text-xl font-semibold">Recebemos! Retorno em até 1 dia útil</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {field("nome", "Nome*", "text", { autoComplete: "name" })}
                {field("email", "E-mail corporativo*", "email", { autoComplete: "email" })}
                {field("celular", "Celular*", "tel", { inputMode: "numeric", autoComplete: "tel" })}
                {field("cnpj", "CNPJ da empresa*", "text", { inputMode: "numeric" })}
              </div>
              <div>
                <select name="segmento" value={v.segmento} onChange={set("segmento")} onBlur={blur("segmento")} className={`w-full rounded-xl border bg-background px-4 py-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 ${v.segmento ? "" : "text-muted-foreground"} ${show("segmento") ? "border-destructive" : "border-input"}`}>
                  <option value="" disabled>Segmento*</option>
                  {segments.map((s) => <option key={s} value={s} className="text-foreground">{s}</option>)}
                </select>
                {show("segmento") && <p className="mt-1 text-xs text-destructive">{errors.segmento}</p>}
              </div>
              <label className="relative block">
                <textarea name="mensagem" value={v.mensagem} onChange={set("mensagem")} placeholder=" " rows={3} className={`${inputCls} border-input resize-none`} />
                <span className={labelCls}>Como podemos ajudar? (opcional)</span>
              </label>
              {Object.entries(tracking).map(([k, val]) => <input key={k} type="hidden" name={k} value={val} />)}
              {status === "error" && <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">Não conseguimos enviar agora. Tente de novo em instantes.</p>}
              <button type="submit" disabled={status === "sending"} className="btn-shine group flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-70">
                {status === "sending" ? (<><Loader2 className="relative z-10 h-4 w-4 animate-spin" /><span className="relative z-10">Enviando…</span></>) : (<><span className="relative z-10">Enviar solicitação</span><ArrowRight className="relative z-10 h-4 w-4 transition group-hover:translate-x-1" /></>)}
              </button>
              <p className="text-xs leading-relaxed text-muted-foreground">Sua mensagem vai direto para o time comercial e você recebe uma cópia por e-mail. Dados tratados conforme a <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Política de Privacidade</a>. A Credify não faz empréstimos nem financiamentos. Cuidado com fraudes que usam o nosso nome.</p>
            </form>
          )}
        </div>
      </div>
      <footer className="relative mx-auto mt-16 grid max-w-7xl gap-6 border-t border-primary-foreground/10 px-6 pt-8 text-sm text-primary-foreground/60 md:grid-cols-[auto_1fr_auto] md:items-center">
        <img src={logo.url} alt="Credify" className="h-7 w-auto brightness-0 invert" />
        <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
          <a href="https://www.credify.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground">credify.com.br</a>
          <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground">Política de Privacidade</a>
        </nav>
        <div className="flex gap-3">
          {socials.map((s) => (
            <a key={s.l} href={s.h} target="_blank" rel="noopener noreferrer" aria-label={s.l} className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/15 transition hover:border-accent hover:text-accent"><s.i className="h-4 w-4" /></a>
          ))}
        </div>
        <p className="md:col-span-3">© {new Date().getFullYear()} Credify · Datatech desde 2006</p>
      </footer>
    </section>
  );
}
