import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060D0B]";

const variants = {
  primary:
    "bg-gradient-to-r from-[#10B981] to-[#34D399] text-[#03130E] shadow-[0_0_26px_-6px_rgba(52,211,153,0.65)] hover:shadow-[0_0_34px_-4px_rgba(52,211,153,0.85)] hover:brightness-105",
  secondary:
    "bg-[#0E1C18] text-[#ECFDF5] border border-emerald-400/30 hover:border-emerald-300/60 hover:bg-[#132620]",
  whatsapp:
    "bg-[#22C55E] text-[#04150A] shadow-[0_0_26px_-6px_rgba(34,197,94,0.65)] hover:shadow-[0_0_34px_-4px_rgba(34,197,94,0.85)] hover:brightness-105",
  ghost:
    "text-[#ECFDF5] border border-emerald-400/20 bg-emerald-500/5 hover:bg-emerald-500/15 hover:border-emerald-400/40",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "Evoplayer",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
