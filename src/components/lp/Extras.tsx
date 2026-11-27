import { useEffect, useState } from "react";
import { scrollTo } from "./Primitives";
import { PRIVACY_URL } from "./Contact";

// PENDENTE: ID do Google Tag Manager da Credify (GA4 e Pixel da Meta são configurados dentro do GTM).
const GTM_ID = "";

function loadGtm() {
  if (!GTM_ID || document.getElementById("gtm-script")) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const c = localStorage.getItem("cookie_consent");
    if (c === "accepted") loadGtm();
    else if (!c) setOpen(true);
  }, []);
  if (!open) return null;
  const choose = (c: "accepted" | "rejected") => { localStorage.setItem("cookie_consent", c); if (c === "accepted") loadGtm(); setOpen(false); };
  return (
    <div role="dialog" aria-label="Aviso de cookies" className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-2xl rounded-2xl border border-border bg-card p-5 text-sm shadow-card md:bottom-6">
      <p className="text-muted-foreground">Usamos cookies para medir o desempenho desta página e melhorar sua experiência. Saiba mais na <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">Política de Privacidade</a>.</p>
      <div className="mt-4 flex justify-end gap-3">
        <button onClick={() => choose("rejected")} className="rounded-full border border-border px-5 py-2 font-semibold text-foreground/70 hover:border-primary">Recusar</button>
        <button onClick={() => choose("accepted")} className="rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">Aceitar</button>
      </div>
    </div>
  );
}

export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const c = document.getElementById("contato");
      const inForm = c ? c.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > 500 && !inForm);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <button onClick={() => scrollTo("contato")} className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground">Falar com um especialista</button>
    </div>
  );
}
