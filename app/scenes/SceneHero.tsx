"use client";

import { useState } from "react";
import { TypewriterText } from "@/components/TypewriterText";
import { MarkerHighlight } from "@/components/MarkerHighlight";
import { PageNumber } from "@/components/PageNumber";

export function SceneHero() {
  const [slugDone, setSlugDone] = useState(false);
  const [nameDone, setNameDone] = useState(false);
  const [subtitleStartDone, setSubtitleStartDone] = useState(false);
  const [subtitleDone, setSubtitleDone] = useState(false);
  const [taglineLine1Done, setTaglineLine1Done] = useState(false);

  return (
    <section
      aria-labelledby="hero-name"
      className="relative min-h-screen flex flex-col justify-center px-6 sm:px-16 lg:px-24"
    >
      <PageNumber number={1} />

      <div className="mx-auto w-full max-w-[760px]">
        <p className="font-mono-script text-[14px] tracking-[0.15em] uppercase text-[var(--color-ink-faded)] mb-10">
          <TypewriterText
            text="פנים. שולחן עבודה. שלוש לפנות בוקר."
            speed={30}
            showCursor={false}
            onDone={() => setSlugDone(true)}
            as="span"
          />
        </p>

        <h1
          id="hero-name"
          className="font-hebrew font-bold text-[clamp(64px,9vw,128px)] leading-[0.95] tracking-[-0.02em] text-[var(--color-ink)] mb-6"
        >
          <TypewriterText
            text="ירדן מנור"
            speed={70}
            startDelay={200}
            trigger={slugDone}
            onDone={() => setNameDone(true)}
            as="span"
          />
        </h1>

        <p className="font-hebrew font-medium text-[clamp(28px,4vw,44px)] leading-[1.2] text-[var(--color-ink)] mb-12">
          <TypewriterText
            text="כותב חיים. "
            speed={50}
            startDelay={150}
            trigger={nameDone}
            showCursor={false}
            onDone={() => setSubtitleStartDone(true)}
            as="span"
          />
          {subtitleStartDone && (
            <MarkerHighlight trigger delay={50}>
              <TypewriterText
                text="בעיקר את שלו"
                speed={50}
                trigger
                showCursor={false}
                onDone={() => setSubtitleDone(true)}
                as="span"
              />
            </MarkerHighlight>
          )}
          {subtitleDone && <span aria-hidden="true">.</span>}
          <span className="sr-only">כותב חיים. בעיקר את שלו.</span>
        </p>

        <div className="font-hebrew text-[20px] leading-[1.6] text-[var(--color-ink-soft)] mb-20 space-y-1">
          <div>
            <TypewriterText
              text="שלושה ספרים. כמה מאות פאדיחות."
              speed={35}
              startDelay={300}
              trigger={subtitleDone}
              showCursor={false}
              onDone={() => setTaglineLine1Done(true)}
              as="span"
            />
          </div>
          <div>
            <TypewriterText
              text="ומישהו היה צריך לתעד את זה."
              speed={35}
              startDelay={150}
              trigger={taglineLine1Done}
              showCursor={false}
              as="span"
            />
          </div>
        </div>

        <div className="font-mono-script text-[14px] tracking-[0.1em] text-[var(--color-ink-faded)] scroll-cue">
          <span aria-hidden="true">↓ </span>
          המשך לקריאה
        </div>
      </div>
    </section>
  );
}
