"use client";

import { useInViewOnce } from "@/hooks/useInViewOnce";
import { TypewriterText } from "./TypewriterText";

interface SceneHeadingProps {
  text: string;
  className?: string;
  immediate?: boolean;
  speed?: number;
}

export function SceneHeading({
  text,
  className,
  immediate = false,
  speed = 45,
}: SceneHeadingProps) {
  const { ref, inView } = useInViewOnce<HTMLHeadingElement>(0.3);
  const trigger = immediate || inView;

  return (
    <h2
      ref={ref}
      className={`font-hebrew font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] text-[var(--color-ink)] ${className ?? ""}`}
    >
      <TypewriterText text={text} speed={speed} trigger={trigger} as="span" />
    </h2>
  );
}
