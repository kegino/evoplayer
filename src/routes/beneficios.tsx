import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do Evoplayer — IPTV 4K H265 sem travamentos";
const DESCRIPTION =
  "Veja os diferenciais do Evoplayer: código 98653, 35.000+ canais ao vivo, VOD diário em 4K, futebol sem engasgos, suporte M3U/MAG/HLS/MPEGTS/RTMP e atendimento humano.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Tecnologia H265 anti-travamento",
    d: "Transmissão moderna em HEVC que consome menos internet e entrega quadros contínuos mesmo em 4K.",
  },
  {
    icon: Tv,
    t: "35.000+ canais organizados",
    d: "Grade nacional e internacional com EPG atualizado, separada por esportes, filmes, notícias, variedades e infantil.",
  },
  {
    icon: Film,
    t: "Catálogo VOD atualizado todo dia",
    d: "Lançamentos de cinema, séries completas, animes e desenhos com opções dubladas e legendadas.",
  },
  {
    icon: Trophy,
    t: "Esportes e Pay-Per-View ao vivo",
    d: "Brasileirão, Champions, Libertadores, UFC, NBA e Fórmula 1 em canais dedicados de baixa latência.",
  },
  {
    icon: MonitorPlay,
    t: "Ativação simples com código 98653",
    d: "Configuração ágil em Smart TV Samsung, LG, Android TV, TV Box, Fire TV Stick, celulares e computadores.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Compatibilidade total com os principais protocolos e players profissionais do mercado.",
  },
  {
    icon: Wifi,
    t: "Estabilidade em horários de pico",
    d: "Servidores dimensionados com rotas otimizadas no Brasil para suportar grandes decisões esportivas.",
  },
  {
    icon: ShieldCheck,
    t: "Controle parental e segurança",
    d: "Categoria Adulto (+18) protegida por PIN opcional e pagamento protegido por Pix, cartão ou boleto.",
  },
  {
    icon: Headphones,
    t: "Suporte humano 7 dias por semana",
    d: "Equipe real no WhatsApp pronta para orientar instalação, ajustes de player e renovação sem demora.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Diferenciais Evoplayer"
          title={
            <>
              Por que o Evoplayer entrega <span className="gradient-text">fluidez de verdade</span>
            </>
          }
          description="Unimos infraestrutura H265 de alto desempenho, catálogo gigante em 4K e ativação guiada com o código 98653."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#34D399]/50"
            >
              <div className="grid size-12 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-500/12 text-[#34D399]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#ECFDF5]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#8EAFA4]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 obsidian-panel rounded-3xl p-10 text-center relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-[#34D399]/10"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <Sparkles className="mx-auto size-8 text-[#34D399]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-bold text-[#ECFDF5]">
              Valide todos os benefícios na sua tela
            </h2>
            <p className="mt-3 text-[#8EAFA4]">
              Solicite seu teste grátis do Evoplayer pelo WhatsApp e comprove a velocidade de carregamento e a nitidez em 4K.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Benefícios Evoplayer"
                label="Fazer Teste Grátis"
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
        </div>
      </section>
    </div>
  );
}
