"use client";

import { useEffect, useState } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  startDelay?: number;
  trigger?: boolean;
  showCursor?: boolean;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  onDone?: () => void;
}

export function TypewriterText({
  text,
  speed,
  startDelay,
  trigger = true,
  showCursor = true,
  className,
  as: Tag = "span",
  onDone,
}: TypewriterTextProps) {
  const { value, done } = useTypewriter(text, { speed, startDelay, trigger });
  const [cursorState, setCursorState] = useState<"blink" | "fading" | "gone">(
    "blink",
  );

  useEffect(() => {
    if (!done) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCursorState("blink");
      return;
    }
    onDone?.();
    if (!showCursor) return;
    const fadeStart = setTimeout(() => setCursorState("fading"), 1500);
    const gone = setTimeout(() => setCursorState("gone"), 1900);
    return () => {
      clearTimeout(fadeStart);
      clearTimeout(gone);
    };
  }, [done, onDone, showCursor]);

  return (
    <Tag className={className}>
      <span aria-hidden="true">{value}</span>
      {showCursor && cursorState !== "gone" && (
        <span
          aria-hidden="true"
          className={`typing-cursor ${cursorState === "fading" ? "fading" : ""}`}
        >
          ▋
        </span>
      )}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
