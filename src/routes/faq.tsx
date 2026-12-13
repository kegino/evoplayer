import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ Evoplayer — Perguntas frequentes sobre o código 98653 e IPTV 4K";
const DESCRIPTION =
  "Tire todas as suas dúvidas sobre o Evoplayer: ativação com código 98653, Smart TV, TV Box, internet recomendada para 4K H265, teste grátis, planos e renovação.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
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
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Ajuda Evoplayer"
          title={
            <>
              Perguntas <span className="gradient-text">frequentes</span>
            </>
          }
          description="Reunimos as respostas mais buscadas sobre o Evoplayer, ativação pelo código 98653, qualidade 4K H265 e planos."
        />

        <div className="mt-14">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas Evoplayer código 98653"
            label="Falar com o suporte Evoplayer"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
