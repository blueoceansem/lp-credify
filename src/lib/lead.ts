// Lead form helpers: masks, validation, tracking params, submission.

export const onlyDigits = (v: string) => v.replace(/\D/g, "");

export function maskPhone(v: string) {
  const d = onlyDigits(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function isValidPhone(v: string) {
  const d = onlyDigits(v);
  return d.length === 11 && d[2] === "9";
}

export function maskCnpj(v: string) {
  const d = onlyDigits(v).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

export function isValidCnpj(v: string) {
  const d = onlyDigits(v);
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false;
  const calc = (len: number) => {
    const w = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = w.reduce((acc, wi, i) => acc + Number(d[i]) * wi, 0);
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(12) === Number(d[12]) && calc(13) === Number(d[13]);
}

const FREE_DOMAINS = ["gmail.com", "hotmail.com", "outlook.com", "live.com", "yahoo.com", "yahoo.com.br", "icloud.com", "bol.com.br", "uol.com.br", "terra.com.br", "ig.com.br", "msn.com", "protonmail.com"];
export function isFreeEmail(v: string) {
  const dom = v.trim().toLowerCase().split("@")[1];
  return !!dom && FREE_DOMAINS.includes(dom);
}

export const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"] as const;

/** Reads tracking params from the URL (persisted for the session so they survive navigation). */
export function readTracking(): Record<string, string> {
  const out: Record<string, string> = {};
  const qs = new URLSearchParams(window.location.search);
  for (const k of TRACKING_KEYS) {
    const v = qs.get(k) ?? sessionStorage.getItem(`trk_${k}`) ?? "";
    if (v) { out[k] = v; sessionStorage.setItem(`trk_${k}`, v); }
  }
  return out;
}

// PENDENTE: destino do lead (CRM / canal da agência) a ser informado pela Credify.
export const LEAD_ENDPOINT = "";

export async function submitLead(data: Record<string, string>) {
  if (!LEAD_ENDPOINT) throw new Error("Destino do formulário ainda não configurado.");
  const res = await fetch(LEAD_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error(`Falha no envio (${res.status})`);
}

export function trackLead(segment: string) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push({ event: "generate_lead", lead_segment: segment });
}
