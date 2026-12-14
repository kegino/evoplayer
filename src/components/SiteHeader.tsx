import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-emerald-400/15 bg-[#060D0B]/85 backdrop-blur-xl transition-all duration-300",
        scrolled && "shadow-[0_12px_40px_-20px_rgba(16,185,129,0.45)] border-emerald-400/25",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-display text-xl font-bold text-[#ECFDF5]"
          aria-label="Evoplayer — Página Inicial"
        >
          <img
            src="/logo.webp"
            alt="Emblema Evoplayer"
            title="Evoplayer — Player IPTV 4K"
            width={36}
            height={36}
            decoding="async"
            className="size-9 rounded-lg ring-emerald-400/35 shadow-[0_0_16px_rgba(52,211,153,0.4)] transition-transform duration-200 group-hover:scale-105 drop-shadow-sm"
          />
          <span className="tracking-tight">
            Evo<span className="text-[#34D399]">player</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#8EAFA4] transition-colors hover:bg-emerald-500/10 hover:text-[#ECFDF5]"
              activeProps={{
                className: "bg-emerald-500/15 text-[#34D399] ring-1 ring-emerald-400/25",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Evoplayer"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-full border border-emerald-400/25 bg-[#0E1C18] text-[#ECFDF5] hover:border-emerald-300/50"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-emerald-400/15 bg-[#060D0B]/95 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page py-5 flex flex-col gap-1.5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#8EAFA4] transition-colors hover:bg-emerald-500/10 hover:text-[#ECFDF5]"
                activeProps={{
                  className: "bg-emerald-500/15 text-[#34D399] border border-emerald-400/25",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 pt-3 border-t border-emerald-400/15">
              <WhatsAppButton
                keyword="Teste Grátis Evoplayer"
                label="Fazer Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Evoplayer"
                label="Assinar Agora"
                variant="primary"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
