import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato Evoplayer — Suporte humano 7 dias no WhatsApp";
const DESCRIPTION =
  "Fale com o atendimento oficial Evoplayer no WhatsApp para ativação com código 98653, teste grátis, assinatura, renovação e suporte técnico em Smart TV, TV Box e celular.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "Evoplayer",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a equipe <span className="gradient-text">Evoplayer</span>
            </>
          }
          description="Suporte humano todos os dias pelo WhatsApp para liberar seu teste grátis, configurar o código 98653 ou renovar seu plano."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis & Assinatura",
              d: "Quer experimentar o Evoplayer em 4K ou escolher seu plano? Atendemos na hora pelo WhatsApp.",
              k: "Teste e Assinatura Evoplayer código 98653",
            },
            {
              icon: Clock,
              t: "Renovação Rápida",
              d: "Seu período está vencendo? Renove em minutos mantendo seus favoritos e configurações salvas.",
              k: "Renovação Evoplayer",
            },
            {
              icon: Shield,
              t: "Suporte de Instalação",
              d: "Precisa de ajuda na Smart TV, TV Box, Fire TV Stick ou celular? Guiamos passo a passo.",
              k: "Suporte Técnico Evoplayer código 98653",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="glass-card flex flex-col rounded-2xl p-7">
              <div className="grid size-12 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-[#34D399]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#ECFDF5]">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#8EAFA4]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 obsidian-panel rounded-3xl p-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#34D399]">
            Atendimento humano · 7 dias por semana
          </p>
          <p className="mt-3 font-display text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm text-[#8EAFA4]">
            Ativação guiada com código 98653 para todo o Brasil.
          </p>
        </div>
      </section>
    </div>
  );
}
