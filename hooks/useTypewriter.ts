"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

interface UseTypewriterOptions {
  speed?: number;
  startDelay?: number;
  trigger?: boolean;
}

export function useTypewriter(
  text: string,
  { speed = 45, startDelay = 0, trigger = true }: UseTypewriterOptions = {},
): { value: string; done: boolean } {
  const reducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState("");
  const [animatedDone, setAnimatedDone] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (reducedMotion) return;
    if (!trigger) return;

    const timers = timersRef.current;
    timers.length = 0;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnimatedValue("");
    setAnimatedDone(false);

    const start = setTimeout(() => {
      const chars = Array.from(text);
      chars.forEach((_, i) => {
        const t = setTimeout(() => {
          setAnimatedValue(chars.slice(0, i + 1).join(""));
          if (i === chars.length - 1) {
            setAnimatedDone(true);
          }
        }, i * speed);
        timers.push(t);
      });
    }, startDelay);

    timers.push(start);

    return () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
    };
  }, [text, speed, startDelay, trigger, reducedMotion]);

  if (reducedMotion) {
    return { value: text, done: true };
  }

  return { value: animatedValue, done: animatedDone };
}
