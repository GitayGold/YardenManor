"use client";

import { useInViewOnce } from "@/hooks/useInViewOnce";
import { TypewriterText } from "./TypewriterText";

interface SceneSlugLineProps {
  text: string;
  immediate?: boolean;
}

export function SceneSlugLine({ text, immediate = false }: SceneSlugLineProps) {
  const { ref, inView } = useInViewOnce<HTMLParagraphElement>(0.3);
  const trigger = immediate || inView;

  return (
    <p
      ref={ref}
      className="font-mono-script text-[14px] tracking-[0.15em] uppercase text-[var(--color-ink-faded)] mb-6"
    >
      <TypewriterText
        text={text}
        speed={30}
        trigger={trigger}
        showCursor={false}
        as="span"
      />
    </p>
  );
}
