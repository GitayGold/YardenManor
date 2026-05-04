"use client";

import { useEffect, useState } from "react";

interface MarkerHighlightProps {
  children: React.ReactNode;
  trigger?: boolean;
  delay?: number;
}

export function MarkerHighlight({
  children,
  trigger = true,
  delay = 0,
}: MarkerHighlightProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!trigger) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnimate(false);
      return;
    }
    const t = setTimeout(() => setAnimate(true), delay);
    return () => clearTimeout(t);
  }, [trigger, delay]);

  return (
    <span className="relative inline-block whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[-6px] bottom-[0.05em] -z-10 h-[0.55em] -skew-x-3 bg-[var(--color-marker)] ${
          animate ? "marker-wipe" : ""
        }`}
        style={{
          clipPath: animate ? undefined : "inset(0 0 0 100%)",
        }}
      />
      <span className="relative">{children}</span>
    </span>
  );
}
