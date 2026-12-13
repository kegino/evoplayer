import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  perMonth: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ canais ao vivo",
  "Filmes e Séries atualizados diariamente",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol, PPV e Esportes ao vivo",
  "Desenhos, Kids e Animes",
  "Categoria Adulto (+18) com PIN",
  "Conteúdos Legendados e Dublados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS e RTMP",
  "Ativação rápida código 98653 + WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    perMonth: "R$35/mês",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal Evoplayer",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    perMonth: "R$30/mês",
    period: "3 meses de acesso completo",
    keyword: "Plano Trimestral Evoplayer",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    perMonth: "R$28,33/mês",
    period: "6 meses de acesso completo",
    keyword: "Plano Semestral Evoplayer",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    perMonth: "R$23,33/mês",
    period: "12 meses de acesso completo",
    keyword: "Plano Anual Evoplayer",
    featured: true,
    badge: "Melhor custo-benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5",
        plan.featured
          ? "border border-[#34D399]/70 bg-gradient-to-b from-emerald-500/20 via-[#0E1C18] to-[#081310] shadow-[0_0_48px_-12px_rgba(52,211,153,0.55)]"
          : "glass-card hover:border-emerald-400/45",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#10B981] to-[#34D399] px-3.5 py-1 text-xs font-bold text-[#03130E] shadow-[0_0_24px_rgba(52,211,153,0.6)]">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="border-b border-emerald-400/15 pb-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#34D399]">
          Evoplayer {plan.name}
        </p>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span className="font-display text-5xl font-bold tracking-tight text-[#ECFDF5]">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-medium text-[#34D399]">{plan.perMonth}</p>
        <p className="mt-1 text-sm text-[#8EAFA4]">{plan.period}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-[#34D399]">
              <Check className="size-3" aria-hidden="true" />
            </span>
            <span className="text-[#8EAFA4]">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} Evoplayer`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
