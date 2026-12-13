import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — Evoplayer";
const DESCRIPTION =
  "Política de Privacidade do Evoplayer: transparência sobre coleta, uso e proteção dos seus dados conforme a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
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
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#ECFDF5] sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-[#8EAFA4]">Última atualização: 15 de maio de 2026</p>

        <div className="mt-8 space-y-6 text-[#8EAFA4] leading-relaxed">
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              1. Informações que coletamos
            </h2>
            <p className="mt-2">
              Coletamos apenas os dados essenciais para prestar o atendimento e liberar o acesso ao
              Evoplayer: nome, número de WhatsApp, dispositivo utilizado e confirmação de pagamento
              processada pelo gateway oficial. Dados bancários ou de cartão nunca são armazenados em
              nossos servidores.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              2. Finalidade do tratamento
            </h2>
            <p className="mt-2">
              Utilizamos essas informações exclusivamente para ativação de teste grátis, configuração
              com o código 98653, suporte técnico, renovações solicitadas pelo cliente e comunicados
              operacionais do Evoplayer. Não vendemos nem compartilhamos dados com terceiros para
              fins publicitários.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              3. Cookies e métricas agregadas
            </h2>
            <p className="mt-2">
              O site emprega cookies técnicos necessários para desempenho e métricas anônimas de
              navegação que nos ajudam a melhorar os tutoriais e a velocidade das páginas.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode
              solicitar confirmação, atualização, anonimização ou exclusão dos seus dados a qualquer
              momento pelo nosso canal oficial.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">5. Canal de contato</h2>
            <p className="mt-2">
              Para qualquer questão relacionada à privacidade no Evoplayer, fale conosco pelo
              WhatsApp oficial {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
