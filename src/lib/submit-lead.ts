import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isValidCnpj, isValidPhone, LEAD_SEGMENTS, TRACKING_KEYS } from "./lead";

const trackingField = z.string().max(2048).optional();
const leadSchema = z.object({
  nome: z.string().trim().min(2).max(200),
  email: z.string().trim().max(254).email(),
  celular: z.string().max(30).refine(isValidPhone),
  cnpj: z.string().max(24).refine(isValidCnpj),
  segmento: z.string().refine((segmento) => LEAD_SEGMENTS.includes(segmento)),
  mensagem: z.string().max(5000),
  pagina: z.string().max(4096).url(),
  ...Object.fromEntries(TRACKING_KEYS.map((key) => [key, trackingField])),
});

export const submitLead = createServerFn({ method: "POST" })
  .validator(leadSchema)
  .handler(async ({ data }) => {
    const endpoint = process.env["CREDIFY_LEAD_WEBHOOK_URL"];
    if (!endpoint) throw new Error("Destino do formulário ainda não configurado.");

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Falha no envio (${response.status})`);
  });
