interface SceneDividerProps {
  label?: string;
}

export function SceneDivider({ label = "CUT TO" }: SceneDividerProps) {
  const dashes = "─────────";
  return (
    <div
      className="my-24 flex items-center justify-center font-mono-script text-[14px] tracking-[0.15em] text-[var(--color-ink-faded)] select-none"
      aria-hidden="true"
    >
      <span dir="ltr">
        {dashes}  {label}  {dashes}
      </span>
    </div>
  );
}
