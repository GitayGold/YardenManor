import { MarginNote } from "./MarginNote";

interface ActCardProps {
  label: string;
  meta: string;
  title: React.ReactNode;
  pitch: string;
  ctaLabel: string;
  ctaHref?: string;
  marginNote?: React.ReactNode;
}

export function ActCard({
  label,
  meta,
  title,
  pitch,
  ctaLabel,
  ctaHref = "#",
  marginNote,
}: ActCardProps) {
  return (
    <article className="relative">
      <div className="mb-3 font-mono-script text-[13px] tracking-[0.15em] uppercase text-[var(--color-ink-faded)]">
        {label}
      </div>
      <div className="mb-6 font-mono-script text-[13px] text-[var(--color-ink-faded)]">
        <span dir="ltr">{meta}</span>
      </div>

      <h3 className="mb-6 font-hebrew font-bold text-[clamp(28px,4.5vw,44px)] leading-[1.15] text-[var(--color-ink)]">
        {title}
      </h3>

      <p className="mb-8 font-hebrew text-[18px] leading-[1.75] text-[var(--color-ink)]">
        {pitch}
      </p>

      <a
        href={ctaHref}
        className="font-mono-script text-[14px] tracking-[0.05em] text-[var(--color-ink)] underline-offset-4 hover:underline focus-visible:underline"
      >
        {ctaLabel} <span aria-hidden="true">←</span>
      </a>

      {marginNote && <MarginNote>{marginNote}</MarginNote>}
    </article>
  );
}
