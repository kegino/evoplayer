import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-emerald-400/20 bg-[#040908]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#ECFDF5]">
            <img
              src="/logo.webp"
              alt="Logo Evoplayer"
              title="Evoplayer — IPTV 4K"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-lg ring-emerald-400/35 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              Evo<span className="text-[#34D399]">player</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#8EAFA4]">
            Evoplayer oferece ativação rápida com o código 98653, mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K H265 para Smart TV, TV Box, Fire Stick e celular — com suporte humano 7 dias por semana.
          </p>
          <p className="mt-3 text-xs font-medium text-[#34D399]">
            WhatsApp oficial: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-6">
            <WhatsAppButton keyword="Evoplayer código 98653" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#34D399]">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#8EAFA4]">
            <li><Link to="/planos" className="transition-colors hover:text-[#ECFDF5]">Planos Evoplayer</Link></li>
            <li><Link to="/beneficios" className="transition-colors hover:text-[#ECFDF5]">Benefícios 4K H265</Link></li>
            <li><Link to="/como-funciona" className="transition-colors hover:text-[#ECFDF5]">Como Ativar (Código 98653)</Link></li>
            <li><Link to="/teste" className="transition-colors hover:text-[#ECFDF5]">Teste Grátis</Link></li>
            <li><Link to="/blog" className="transition-colors hover:text-[#ECFDF5]">Blog & Tutoriais</Link></li>
            <li><Link to="/faq" className="transition-colors hover:text-[#ECFDF5]">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#34D399]">
            Suporte & Legal
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#8EAFA4]">
            <li><Link to="/contato" className="transition-colors hover:text-[#ECFDF5]">Contato WhatsApp</Link></li>
            <li><Link to="/politica-de-privacidade" className="transition-colors hover:text-[#ECFDF5]">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="transition-colors hover:text-[#ECFDF5]">Termos de Uso</Link></li>
            <li><a href="/sitemap.xml" className="transition-colors hover:text-[#ECFDF5]">Sitemap XML</a></li>
            <li><a href="/rss.xml" className="transition-colors hover:text-[#ECFDF5]">Feed RSS</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-400/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-[#8EAFA4] sm:flex-row">
          <span>© {year} Evoplayer. Todos os direitos reservados.</span>
          <span>Evoplayer • Código 98653 • Streaming 4K Ultra Fluido</span>
        </div>
      </div>
    </footer>
  );
}
