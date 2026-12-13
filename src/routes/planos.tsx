import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Zap, Headphones } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Planos Evoplayer — Mensal R$35 até Anual R$280 com 35.000+ canais";
const DESCRIPTION =
  "Confira os planos do Evoplayer: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais, filmes, séries em 4K H265 e ativação rápida pelo código 98653.";

const GUARANTEES = [
  {
    icon: Zap,
    title: "Liberação em minutos",
    desc: "Confirmou o pagamento no link oficial, seu acesso Evoplayer com código 98653 é ativado rapidamente.",
  },
  {
    icon: ShieldCheck,
    title: "Zero fidelidade",
    desc: "Você escolhe o período que prefere, sem renovação automática indesejada nem taxas ocultas.",
  },
  {
    icon: Headphones,
    title: "Suporte incluso",
    desc: "Ajuda humana 7 dias por semana no WhatsApp para instalar em Smart TV, TV Box, Fire Stick ou celular.",
  },
];

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos Evoplayer",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `Evoplayer ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos Evoplayer"
          title={
            <>
              O mesmo catálogo 4K em <span className="gradient-text">todos os planos</span>
            </>
          }
          description="Mais de 35.000 canais ao vivo, filmes, séries, esportes e ativação guiada pelo código 98653. Escolha a duração ideal para economizar."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {GUARANTEES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card rounded-2xl p-6">
              <div className="grid size-11 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-[#34D399]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#ECFDF5]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#8EAFA4]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 obsidian-panel rounded-3xl p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
            Quer testar o Evoplayer antes de assinar?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#8EAFA4]">
            Fale com nossa equipe no WhatsApp, receba o teste grátis e valide a qualidade 4K na sua Smart TV, TV Box ou celular.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos Evoplayer"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              keyword="Dúvidas Planos Evoplayer"
              label="Tirar dúvidas no WhatsApp"
              variant="secondary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
