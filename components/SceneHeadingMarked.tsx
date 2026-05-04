"use client";

import { useState } from "react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { TypewriterText } from "./TypewriterText";
import { MarkerHighlight } from "./MarkerHighlight";

interface SceneHeadingMarkedProps {
  pre?: string;
  marker: string;
  post?: string;
  className?: string;
  speed?: number;
  id?: string;
}

export function SceneHeadingMarked({
  pre = "",
  marker,
  post = "",
  className,
  speed = 45,
  id,
}: SceneHeadingMarkedProps) {
  const { ref, inView } = useInViewOnce<HTMLHeadingElement>(0.3);
  const [preDone, setPreDone] = useState(pre.length === 0);
  const [markerDone, setMarkerDone] = useState(false);

  return (
    <h2
      ref={ref}
      id={id}
      className={`font-hebrew font-bold text-[clamp(36px,5vw,56px)] leading-[1.1] text-[var(--color-ink)] ${className ?? ""}`}
    >
      {pre && (
        <TypewriterText
          text={pre}
          speed={speed}
          trigger={inView}
          showCursor={false}
          onDone={() => setPreDone(true)}
          as="span"
        />
      )}
      {preDone && inView && (
        <MarkerHighlight trigger delay={50}>
          <TypewriterText
            text={marker}
            speed={speed}
            trigger
            showCursor={false}
            onDone={() => setMarkerDone(true)}
            as="span"
          />
        </MarkerHighlight>
      )}
      {markerDone && post && (
        <TypewriterText
          text={post}
          speed={speed}
          trigger
          showCursor={false}
          as="span"
        />
      )}
      <span className="sr-only">{`${pre}${marker}${post}`}</span>
    </h2>
  );
}
