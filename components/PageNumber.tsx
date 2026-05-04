interface PageNumberProps {
  number: number;
}

export function PageNumber({ number }: PageNumberProps) {
  const padded = String(number).padStart(2, "0");
  return (
    <div className="absolute top-6 end-6 font-mono-script text-[12px] text-[var(--color-ink-faded)]">
      <span>עמ׳ </span>
      <span dir="ltr">{padded}</span>
    </div>
  );
}
