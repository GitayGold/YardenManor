"use client";

import { useInViewOnce } from "@/hooks/useInViewOnce";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface BodyParagraphProps {
  lines: React.ReactNode[];
  className?: string;
  staggerMs?: number;
  baseDelayMs?: number;
}

export function BodyParagraph({
  lines,
  className,
  staggerMs = 80,
  baseDelayMs = 200,
}: BodyParagraphProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.2);
  const reducedMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className={`font-hebrew text-[18px] leading-[1.75] text-[var(--color-ink)] ${className ?? ""}`}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          className={inView && !reducedMotion ? "line-reveal" : ""}
          style={
            inView && !reducedMotion
              ? { animationDelay: `${baseDelayMs + i * staggerMs}ms` }
              : undefined
          }
        >
          {line}
        </div>
      ))}
    </div>
  );
}
