interface DialogueBlockProps {
  character: string;
  parenthetical: string;
  line: string;
}

export function DialogueBlock({
  character,
  parenthetical,
  line,
}: DialogueBlockProps) {
  return (
    <blockquote className="my-16 font-mono-script text-[var(--color-ink)]">
      <div className="text-center text-[15px] tracking-[0.1em] uppercase mb-1">
        {character}
      </div>
      <div className="text-center text-[13px] italic text-[var(--color-ink-soft)] mb-6">
        ({parenthetical})
      </div>
      <p className="mx-auto max-w-[440px] text-center text-[16px] leading-[1.6]">
        {line}
      </p>
    </blockquote>
  );
}
