import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <div
          className={
            center
              ? "inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#34D399]"
              : "inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#34D399]"
          }
        >
          <span className="size-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#ECFDF5] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#8EAFA4] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
