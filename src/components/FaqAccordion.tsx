import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border transition-all duration-200 overflow-hidden",
              isOpen
                ? "border-emerald-400/45 bg-[#0E1C18] shadow-[0_12px_36px_-18px_rgba(16,185,129,0.4)]"
                : "border-emerald-400/20 bg-[#0B1613]/85 hover:border-emerald-400/35",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-emerald-500/5"
            >
              <span className="font-display text-base font-semibold text-[#ECFDF5] sm:text-lg">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all",
                  isOpen
                    ? "border-emerald-400/50 bg-emerald-500/20 text-[#34D399]"
                    : "border-emerald-400/20 bg-emerald-500/5 text-[#8EAFA4]",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-emerald-400/15 px-5 py-4 text-sm leading-relaxed text-[#8EAFA4] sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
