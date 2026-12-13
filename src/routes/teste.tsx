import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, KeyRound } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis Evoplayer — Solicite pelo WhatsApp com código 98653";
const DESCRIPTION =
  "Peça seu teste grátis do Evoplayer pelo WhatsApp sem cartão de crédito. Avalie 35.000+ canais, filmes, séries e esportes em 4K H265 na sua Smart TV, TV Box ou celular.";

const INCLUDES = [
  "Liberação rápida pelo WhatsApp sem pedir cartão",
  "Acesso a mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo completo de filmes e séries dublados e legendados",
  "Futebol, esportes e canais pay-per-view ao vivo",
  "Ativação simplificada com código 98653 em Smart TV, TV Box, Fire Stick e celular",
  "Suporte humano para configurar tudo junto com você",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste Grátis Evoplayer"
              title={
                <>
                  Teste o Evoplayer em 4K <span className="gradient-text">antes de assinar</span>
                </>
              }
              description="Confirme na sua própria internet a troca rápida de canais, a nitidez H265 e o catálogo VOD atualizado diariamente — sem pagar nada."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#8EAFA4]">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#34D399]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Evoplayer código 98653"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Evoplayer"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 obsidian-panel kinetic-grid rounded-3xl p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-[#34D399]">
              <KeyRound className="size-3.5" aria-hidden="true" />
              Código de vinculação: 98653
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
              Como liberar em 3 minutos
            </h2>
            <ol className="mt-6 space-y-4 text-sm leading-relaxed text-[#8EAFA4]">
              <li className="rounded-xl border border-emerald-400/15 bg-[#060D0B]/70 p-4">
                <strong className="text-[#34D399]">1.</strong> Clique em{" "}
                <strong className="text-[#ECFDF5]">Solicitar Teste Grátis</strong> para abrir nosso WhatsApp oficial.
              </li>
              <li className="rounded-xl border border-emerald-400/15 bg-[#060D0B]/70 p-4">
                <strong className="text-[#34D399]">2.</strong> Informe seu aparelho (Smart TV, TV Box, Fire Stick ou celular) e receba o acesso com o código <strong className="text-[#ECFDF5]">98653</strong>.
              </li>
              <li className="rounded-xl border border-emerald-400/15 bg-[#060D0B]/70 p-4">
                <strong className="text-[#34D399]">3.</strong> Abra o Evoplayer, carregue sua grade e aproveite canais e filmes em 4K na hora.
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
