import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Smartphone,
  Sparkles,
  Clock,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";
import { cn } from "@/lib/utils";

const TITLE = "Evoplayer — Código 98653 • IPTV 4K Ultra Fluido com 35.000+ canais";
const DESCRIPTION =
  "Ative o Evoplayer com o código 98653: mais de 35.000 canais ao vivo, filmes, séries e futebol em 4K H265 sem travar. Smart TV, TV Box, Fire Stick e celular. Teste grátis no WhatsApp.";

type TabKey = "canais" | "vod" | "dispositivos";

const CAPABILITY_TABS: Record<
  TabKey,
  {
    label: string;
    icon: typeof Tv;
    eyebrow: string;
    headline: string;
    summary: string;
    metrics: { value: string; label: string }[];
    highlights: string[];
    keyword: string;
  }
> = {
  canais: {
    label: "Canais & Esportes",
    icon: Trophy,
    eyebrow: "Grade Ao Vivo • Baixa Latência",
    headline: "Mais de 35.000 canais ao vivo com zapping imediato",
    summary:
      "Acompanhe Brasileirão, Libertadores, Champions League, UFC, Fórmula 1, NBA, telejornais e canais fechados com estabilidade real em H265 4K, Full HD, HD e SD.",
    metrics: [
      { value: "35.000+", label: "Canais ativos" },
      { value: "60 FPS", label: "Esportes fluidos" },
      { value: "H265", label: "Anti-travamento" },
    ],
    highlights: [
      "Canais esportivos e pay-per-view dedicados em dias de clássico",
      "Guia de programação (EPG) organizado por categorias",
      "Múltiplas fontes de backup em 4K, Full HD, HD e SD",
      "Troca rápida de canais com protocolos HLS e MPEGTS",
    ],
    keyword: "Evoplayer Canais e Esportes 4K",
  },
  vod: {
    label: "Filmes & Séries",
    icon: Film,
    eyebrow: "Catálogo Cinema • Atualização Diária",
    headline: "Estreias de cinema e maratonas completas sob demanda",
    summary:
      "Tenha todos os lançamentos, franquias clássicas, séries completas, animes, desenhos kids e categoria adulta (+18) com senha parental em um só player.",
    metrics: [
      { value: "Diário", label: "Novos títulos" },
      { value: "4K HDR", label: "Imagem de cinema" },
      { value: "2 Áudios", label: "Dublado & Legendado" },
    ],
    highlights: [
      "Catálogo VOD organizado com capas, sinopses e busca rápida",
      "Opções dubladas em português e áudio original com legenda",
      "Seção infantil segura + bloqueio por PIN para categoria +18",
      "Retome filmes e episódios exatamente de onde você parou",
    ],
    keyword: "Evoplayer Filmes e Séries 4K",
  },
  dispositivos: {
    label: "Smart TV & Box",
    icon: Smartphone,
    eyebrow: "Multiplataforma • Código 98653",
    headline: "Instalação guiada na tela que você já tem em casa",
    summary:
      "O Evoplayer foi pensado para rodar leve no controle remoto da Smart TV, no TV Box Android, no Fire TV Stick e também na palma da mão via smartphone.",
    metrics: [
      { value: "98653", label: "Código de ativação" },
      { value: "5 min", label: "Tempo de setup" },
      { value: "5 Protocolos", label: "M3U, MAG, HLS, TS, RTMP" },
    ],
    highlights: [
      "Smart TVs Samsung (Tizen), LG (webOS), Android TV e Google TV",
      "Android TV Box, Amazon Fire TV Stick, Mi Stick e receptores MAG",
      "Celulares Android, iPhone, iPad, notebooks e navegadores",
      "Suporte humano no WhatsApp enviando o passo a passo da sua tela",
    ],
    keyword: "Evoplayer Smart TV e TV Box código 98653",
  },
};

const BENEFITS = [
  {
    icon: Zap,
    title: "Streaming H265 ultra fluido",
    desc: "Compressão inteligente HEVC aliada a rotas brasileiras de CDN elimina travamentos até no horário nobre.",
  },
  {
    icon: Tv,
    title: "35.000+ canais e VOD diário",
    desc: "Emissoras abertas, fechadas, infantis, documentários, filmes recém-lançados e séries completas em um só lugar.",
  },
  {
    icon: Trophy,
    title: "Todos os esportes e PPV",
    desc: "Futebol nacional e europeu, lutas, automobilismo e canais alternativos em 4K e Full HD com áudio cristalino.",
  },
  {
    icon: KeyRound,
    title: "Ativação rápida código 98653",
    desc: "Sem digitar endereços complicados: use o código 98653 e receba o acesso liberado diretamente no WhatsApp.",
  },
  {
    icon: ShieldCheck,
    title: "Pagamento seguro e sem fidelidade",
    desc: "Assine por Pix, cartão ou boleto no link oficial, sem multa de cancelamento nem cobranças surpresa.",
  },
  {
    icon: Headphones,
    title: "Suporte humano 7 dias",
    desc: "Especialistas reais no WhatsApp ajudam na instalação, troca de dispositivo, ajustes de qualidade e renovação.",
  },
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    tag: "Download",
    title: "Baixe o Evoplayer na sua tela",
    desc: "Instale o aplicativo na Smart TV, Android TV Box, Fire TV Stick ou smartphone seguindo nossa indicação rápida.",
  },
  {
    step: "02",
    tag: "Código 98653",
    title: "Informe o código 98653 e chame no WhatsApp",
    desc: "Aplique o código 98653 no player e fale com nosso atendimento para liberar seu teste grátis ou plano ativo.",
  },
  {
    step: "03",
    tag: "Play em 4K",
    title: "Assista 35.000+ canais sem travar",
    desc: "Sua grade de TV ao vivo, futebol, filmes e séries carrega na hora com suporte completo todos os dias.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Evoplayer — IPTV 4K Ultra Fluido (Código 98653)",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "Evoplayer" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "7310",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `Evoplayer ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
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
          "@type": "ItemList",
          name: "Guias oficiais Evoplayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeTab, setActiveTab] = useState<TabKey>("canais");
  const currentTab = CAPABILITY_TABS[activeTab];

  return (
    <>
      <Hero />

      {/* Interactive 3-Tab Capability Switcher + 6 Mint-Bordered Benefit Cards */}
      <section className="relative py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ecossistema Evoplayer"
            title={
              <>
                Performance 4K pensada para <span className="gradient-text">quem não aceita travar</span>
              </>
            }
            description="Alterne entre os pilares do Evoplayer abaixo e veja por que mais de 7.300 usuários escolheram nossa ativação com código 98653."
          />

          {/* Interactive 3-Tab Switcher */}
          <div className="mt-12">
            <div
              role="tablist"
              aria-label="Recursos do Evoplayer"
              className="mx-auto grid max-w-2xl grid-cols-1 gap-2 rounded-2xl border border-emerald-400/25 bg-[#0A1512] p-2 sm:grid-cols-3"
            >
              {(Object.keys(CAPABILITY_TABS) as TabKey[]).map((key) => {
                const tab = CAPABILITY_TABS[key];
                const Icon = tab.icon;
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`tab-panel-${key}`}
                    id={`tab-${key}`}
                    onClick={() => setActiveTab(key)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200",
                      isSelected
                        ? "bg-gradient-to-r from-[#10B981] to-[#34D399] text-[#03130E] shadow-[0_0_24px_-6px_rgba(52,211,153,0.7)]"
                        : "text-[#8EAFA4] hover:bg-emerald-500/10 hover:text-[#ECFDF5]",
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              id={`tab-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="mt-6 rounded-3xl obsidian-panel kinetic-grid p-6 sm:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#34D399]">
                    {currentTab.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#ECFDF5] sm:text-3xl">
                    {currentTab.headline}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#8EAFA4]">
                    {currentTab.summary}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {currentTab.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-emerald-400/15 bg-[#060D0B]/70 p-3 text-sm text-[#ECFDF5]"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-emerald-400/25 bg-[#060D0B]/85 p-6">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {currentTab.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-emerald-400/20 bg-[#0E1C18] px-2 py-4"
                      >
                        <p className="font-display text-xl font-bold text-[#34D399] sm:text-2xl">
                          {m.value}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#8EAFA4]">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <WhatsAppButton
                      keyword={currentTab.keyword}
                      label="Solicitar Teste Grátis"
                      variant="whatsapp"
                      className="w-full"
                    />
                    <WhatsAppButton
                      href={CHECKOUT_URL}
                      keyword={`Assinatura ${currentTab.keyword}`}
                      label="Assinar Agora"
                      variant="primary"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Sleek Mint-Bordered Benefit Cards */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="group glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#34D399]/50"
              >
                <div className="grid size-12 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-500/12 text-[#34D399] transition-transform duration-200 group-hover:scale-105">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#ECFDF5]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8EAFA4]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="planos" className="border-t border-emerald-400/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos Evoplayer"
            title={
              <>
                Escolha sua duração com <span className="gradient-text">catálogo 100% completo</span>
              </>
            }
            description="Todos os planos liberam os mesmos 35.000+ canais, filmes, séries em 4K H265 e suporte 7 dias — quanto maior o período, maior a economia."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] transition-colors hover:text-[#ECFDF5]"
            >
              Comparar detalhes dos planos Evoplayer
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Code 98653 Onboarding Timeline */}
      <section className="border-t border-emerald-400/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Código 98653 • Onboarding Rápido"
            title={
              <>
                Do download ao 4K em <span className="gradient-text">3 etapas simples</span>
              </>
            }
            description="Ative o Evoplayer na sua Smart TV, TV Box, Fire Stick ou celular em minutos com acompanhamento humano pelo WhatsApp."
          />

          <div className="relative mt-14">
            <div
              className="pointer-events-none absolute top-11 left-[12%] right-[12%] hidden h-0.5 bg-gradient-to-r from-emerald-500/20 via-[#34D399]/70 to-emerald-500/20 md:block"
              aria-hidden="true"
            />
            <ol className="grid gap-6 md:grid-cols-3">
              {ONBOARDING_STEPS.map((item) => (
                <li key={item.step} className="relative glass-card rounded-2xl p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl border border-[#34D399]/50 bg-[#060D0B] font-display text-lg font-bold text-[#34D399] shadow-[0_0_24px_-6px_rgba(52,211,153,0.65)]">
                      {item.step}
                    </span>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-[#34D399]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-[#ECFDF5]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#8EAFA4]">{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] transition-colors hover:text-[#ECFDF5]"
            >
              Ver passo a passo completo do código 98653
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Guides from Blog */}
      <section className="border-t border-emerald-400/15 py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Tutoriais Evoplayer"
              title="Guias práticos para configurar sua tela"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-[#ECFDF5]"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group glass-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#34D399]/50"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0A1613]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#34D399]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#ECFDF5] transition-colors group-hover:text-[#34D399]">
                    {post.title}
                  </h3>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#8EAFA4]">
                    <Clock className="size-3.5" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Emerald-to-Mint Gradient CTA Panel */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-[#34D399]/50 bg-gradient-to-br from-[#10B981] via-[#059669] to-[#064E3B] p-8 text-center shadow-[0_28px_80px_-24px_rgba(16,185,129,0.55)] sm:p-16">
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#34D399]/35 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#060D0B]/40 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#060D0B]/30 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#ECFDF5] backdrop-blur-md">
                <Sparkles className="size-3.5 text-[#A7F3D0]" aria-hidden="true" />
                Teste sem compromisso • Código 98653
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-[#ECFDF5] sm:text-5xl">
                Experimente o Evoplayer em 4K agora mesmo
              </h2>
              <p className="mt-4 text-base text-[#ECFDF5]/90 sm:text-lg">
                Peça seu teste grátis pelo WhatsApp sem cartão de crédito e comprove a estabilidade dos nossos servidores H265 na sua própria tela.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis Evoplayer código 98653"
                  label="Fazer Teste Grátis"
                  variant="secondary"
                  size="lg"
                  className="bg-[#060D0B] border-[#34D399]/60 text-[#ECFDF5] hover:bg-[#0E1C18]"
                />
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Assinatura Evoplayer"
                  label="Assinar Agora"
                  variant="whatsapp"
                  size="lg"
                  className="bg-[#ECFDF5] text-[#03130E] hover:bg-white shadow-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mint-Accented FAQ Accordion */}
      <section className="border-t border-emerald-400/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title="Tudo sobre o Evoplayer e o código 98653"
            description="Respostas diretas sobre instalação, dispositivos compatíveis, teste grátis e renovação."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#8EAFA4]">
              Quer tirar outra dúvida?{" "}
              <Link to="/faq" className="font-semibold text-[#34D399] hover:underline">
                Veja o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#34D399] hover:underline">
                chame nossa equipe no WhatsApp
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
