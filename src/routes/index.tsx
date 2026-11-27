import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/lp/Hero";
import { Pain } from "@/components/lp/Pain";
import { Solution } from "@/components/lp/Solution";
import { Audience } from "@/components/lp/Audience";
import { Proof } from "@/components/lp/Proof";
import { Contact } from "@/components/lp/Contact";
import { CookieBanner, MobileCta } from "@/components/lp/Extras";
import { useRevealAll } from "@/components/lp/hooks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Credify — Sua política de crédito, aplicada em milissegundos" },
      { name: "description", content: "Integre uma vez, consulte mais de 500 fontes e receba a decisão de crédito pronta: aprovar, revisar ou recusar." },
      { property: "og:title", content: "Credify — Decisão de crédito para empresas" },
      { property: "og:description", content: "Integre uma vez, consulte mais de 500 fontes e receba a decisão de crédito pronta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useRevealAll();
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Pain />
      <Solution />
      <Audience />
      <Proof />
      <Contact />
      <MobileCta />
      <CookieBanner />
    </main>
  );
}
