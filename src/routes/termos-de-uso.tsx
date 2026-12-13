import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — Evoplayer";
const DESCRIPTION =
  "Termos de Uso do Evoplayer: condições gerais de contratação, ativação com código 98653, renovação e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#ECFDF5] sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-4 text-sm text-[#8EAFA4]">Última atualização: 15 de maio de 2026</p>

        <div className="mt-8 space-y-6 text-[#8EAFA4] leading-relaxed">
          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">1. Aceitação</h2>
            <p className="mt-2">
              Ao solicitar um teste grátis ou contratar qualquer plano do Evoplayer, o usuário
              concorda integralmente com estes Termos de Uso e com a Política de Privacidade vigente.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              2. Objeto do serviço
            </h2>
            <p className="mt-2">
              O Evoplayer disponibiliza suporte de configuração com o código 98653 e fornecimento de
              acesso à grade de streaming durante o período contratado (Mensal, Trimestral, Semestral
              ou Anual).
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">3. Uso individual</h2>
            <p className="mt-2">
              As credenciais fornecidas são pessoais e intransferíveis, devendo respeitar o limite de
              conexões simultâneas contratado e a legislação aplicável no país de uso.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              4. Pagamento e renovação
            </h2>
            <p className="mt-2">
              A liberação ocorre após a confirmação do pagamento no link oficial. Não praticamos
              renovação automática sem consentimento: ao final do ciclo, o cliente decide livremente
              se deseja renovar pelo WhatsApp.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#ECFDF5]">
              5. Suporte e atualizações
            </h2>
            <p className="mt-2">
              O atendimento técnico é realizado pelo WhatsApp 7 dias por semana. Estes termos podem
              ser atualizados periodicamente, passando a vigorar a partir de sua publicação nesta
              página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
