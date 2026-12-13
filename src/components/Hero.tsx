import { Star, Radio, Film, KeyRound, Headphones } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const SPECS = [
  { icon: KeyRound, label: "Ativação Rápida", value: "Código 98653" },
  { icon: Radio, label: "Grade Ao Vivo", value: "35.000+ Canais" },
  { icon: Film, label: "Catálogo Cinema", value: "VOD Diário 4K" },
  { icon: Headphones, label: "Atendimento Real", value: "Suporte 7 Dias" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-20">
      <img
        src={heroBg}
        alt="Evoplayer — cinema e canais ao vivo em 4K H265 com ativação rápida pelo código 98653"
        title="Evoplayer — IPTV 4K Ultra Fluido com 35.000+ canais"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-50"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#060D0B]/92 via-[#060D0B]/74 to-[#060D0B]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.22),transparent_58%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#060D0B]/80 via-transparent to-[#060D0B]/80"
        aria-hidden="true"
      />

      <div className="container-page relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center py-16 text-center sm:py-24">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#0E1C18]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#34D399] shadow-[0_0_24px_-6px_rgba(52,211,153,0.5)] backdrop-blur-md sm:text-sm">
          <span className="size-2 rounded-full bg-[#34D399] animate-pulse" aria-hidden="true" />
          Evoplayer • Código 98653 • H265 4K Ultra Fluido
        </div>

        <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#ECFDF5] sm:text-6xl lg:text-7xl">
          Evoplayer: <span className="gradient-text">IPTV 4K ultra fluido</span>{" "}
          <span className="block">em qualquer tela sem travar</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#8EAFA4] sm:text-xl">
          Ative o <strong className="text-[#ECFDF5]">Evoplayer</strong> com o código{" "}
          <strong className="text-[#34D399]">98653</strong> e libere mais de{" "}
          <strong className="text-[#ECFDF5]">35.000 canais ao vivo</strong>, filmes, séries e esportes em 4K na sua Smart TV, TV Box, Fire Stick ou celular — com suporte guiado no WhatsApp e planos a partir de{" "}
          <strong className="text-[#ECFDF5]">R$35</strong>.
        </p>

        <div className="mt-9 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
          <WhatsAppButton
            keyword="Teste Grátis Evoplayer código 98653"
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

        <div className="mt-8 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4.5 fill-[#34D399] text-[#34D399]" aria-hidden="true" />
            ))}
            <span className="ml-2 font-display text-sm font-bold text-[#ECFDF5]">4,9/5</span>
          </div>
          <p className="text-sm text-[#8EAFA4]">
            Mais de <strong className="text-[#ECFDF5]">7.300 usuários ativos</strong> no Evoplayer
          </p>
        </div>

        {/* Horizontal 4-cell kinetic spec strip */}
        <div className="mt-12 w-full max-w-5xl rounded-2xl border border-emerald-400/25 bg-[#0E1C18]/85 p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <dl className="grid grid-cols-2 divide-y divide-emerald-400/15 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {SPECS.map(({ icon: Icon, label, value }) => (
              <div key={value} className="flex items-center gap-3 px-4 py-3.5 text-left">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-[#34D399]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-wider text-[#8EAFA4]">
                    {label}
                  </dt>
                  <dd className="font-display text-sm font-bold text-[#ECFDF5] sm:text-base">
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
