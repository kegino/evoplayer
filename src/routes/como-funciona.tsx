import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o Evoplayer — Ativação passo a passo com código 98653";
const DESCRIPTION =
  "Aprenda como baixar, configurar e ativar o Evoplayer com o código 98653 na Smart TV, TV Box, Fire Stick ou celular com suporte guiado pelo WhatsApp.";

const STEPS = [
  {
    n: "01",
    t: "Instale o aplicativo Evoplayer",
    d: "Baixe o app diretamente na loja da sua Smart TV, via Downloader no TV Box / Fire TV Stick ou no seu smartphone.",
  },
  {
    n: "02",
    t: "Insira o código 98653",
    d: "Na tela de vinculação do Evoplayer, utilize o código 98653 para apontar o player rapidamente sem digitar URLs extensas.",
  },
  {
    n: "03",
    t: "Chame nossa equipe no WhatsApp",
    d: "Informe o aparelho utilizado para receber seu teste grátis imediato ou confirmar o plano escolhido (Mensal, Trimestral, Semestral ou Anual).",
  },
  {
    n: "04",
    t: "Receba seus dados de acesso",
    d: "Enviamos usuário, senha e opções compatíveis com M3U, MAG, HLS, MPEGTS e RTMP já calibradas para sua conexão.",
  },
  {
    n: "05",
    t: "Personalize canais e idioma",
    d: "Organize seus favoritos, escolha áudio dublado ou legendado e, se quiser, ative PIN parental na categoria +18.",
  },
  {
    n: "06",
    t: "Conte com suporte todos os dias",
    d: "Precisou trocar de aparelho, ajustar o 4K H265 ou renovar seu ciclo? Nosso atendimento humano responde 7 dias por semana.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar o Evoplayer com código 98653",
          description: DESCRIPTION,
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            {
              "@type": "ListItem",
              position: 2,
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Ativação Código 98653"
          title={
            <>
              Como ativar o Evoplayer <span className="gradient-text">em poucos minutos</span>
            </>
          }
          description="Um fluxo direto, sem burocracia e com acompanhamento real pelo WhatsApp do começo ao fim."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="glass-card rounded-2xl p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-[#34D399]/40 bg-[#060D0B] font-display text-lg font-bold text-[#34D399]">
                {s.n}
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-[#ECFDF5]">{s.t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#8EAFA4]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3.5 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação Evoplayer código 98653"
            label="Ativar pelo WhatsApp"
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
      </section>
    </div>
  );
}
